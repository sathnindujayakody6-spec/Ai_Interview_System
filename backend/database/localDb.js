const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function generateId() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

class LocalModel {
  constructor(collectionName) {
    this.collectionName = collectionName;
    this.filePath = path.join(DATA_DIR, `${collectionName}.json`);
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([]));
    }
  }

  _read() {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data || '[]');
    } catch (e) {
      console.error(`Error reading ${this.collectionName} db:`, e);
      return [];
    }
  }

  _write(data) {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    } catch (e) {
      console.error(`Error writing ${this.collectionName} db:`, e);
    }
  }

  async find(query = {}) {
    const items = this._read();
    const filtered = items.filter(item => {
      for (let key in query) {
        // Handle simple equality or objects
        if (query[key] && typeof query[key] === 'object' && query[key].$in) {
          if (!query[key].$in.includes(item[key])) return false;
        } else if (item[key] !== query[key]) {
          return false;
        }
      }
      return true;
    });

    // Provide query helpers: sort, limit, exec
    const helper = {
      data: filtered,
      sort(sortQuery) {
        const key = Object.keys(sortQuery)[0];
        const order = sortQuery[key];
        this.data.sort((a, b) => {
          if (a[key] < b[key]) return order === -1 || order === 'desc' ? 1 : -1;
          if (a[key] > b[key]) return order === -1 || order === 'desc' ? -1 : 1;
          return 0;
        });
        return this;
      },
      limit(n) {
        this.data = this.data.slice(0, n);
        return this;
      },
      then(resolve) {
        resolve(this.data);
      }
    };

    return helper;
  }

  async findOne(query = {}) {
    const items = this._read();
    const found = items.find(item => {
      for (let key in query) {
        if (item[key] !== query[key]) {
          return false;
        }
      }
      return true;
    });
    return found || null;
  }

  async findById(id) {
    return this.findOne({ _id: id });
  }

  async create(doc) {
    const items = this._read();
    const newDoc = {
      _id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...doc
    };
    items.push(newDoc);
    this._write(items);
    return newDoc;
  }

  async findByIdAndUpdate(id, update, options = {}) {
    const items = this._read();
    const index = items.findIndex(item => item._id === id);
    if (index === -1) return null;

    const current = items[index];
    // Handle mongoose update syntax if it includes $set, etc.
    let updatedFields = {};
    if (update.$set) {
      updatedFields = update.$set;
    } else {
      updatedFields = update;
    }

    const updated = {
      ...current,
      ...updatedFields,
      updatedAt: new Date().toISOString()
    };

    items[index] = updated;
    this._write(items);
    return options.new === false ? current : updated;
  }

  async findOneAndUpdate(query = {}, update = {}, options = {}) {
    const items = this._read();
    const index = items.findIndex(item => {
      for (let key in query) {
        if (item[key] !== query[key]) return false;
      }
      return true;
    });

    let updatedFields = update.$set ? update.$set : update;

    if (index === -1) {
      if (options.upsert) {
        const newDoc = {
          _id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          ...query,
          ...updatedFields
        };
        items.push(newDoc);
        this._write(items);
        return newDoc;
      }
      return null;
    }

    const current = items[index];
    const updated = {
      ...current,
      ...updatedFields,
      updatedAt: new Date().toISOString()
    };
    items[index] = updated;
    this._write(items);
    return options.new === false ? current : updated;
  }

  async findByIdAndDelete(id) {
    const items = this._read();
    const index = items.findIndex(item => item._id === id);
    if (index === -1) return null;
    const removed = items.splice(index, 1)[0];
    this._write(items);
    return removed;
  }

  async deleteOne(query = {}) {
    const items = this._read();
    const index = items.findIndex(item => {
      for (let key in query) {
        if (item[key] !== query[key]) return false;
      }
      return true;
    });
    if (index === -1) return { deletedCount: 0 };
    items.splice(index, 1);
    this._write(items);
    return { deletedCount: 1 };
  }

  async deleteMany(query = {}) {
    const items = this._read();
    const matches = (item) => {
      for (let key in query) {
        if (query[key] && typeof query[key] === 'object' && query[key].$in) {
          if (!query[key].$in.includes(item[key])) return false;
        } else if (item[key] !== query[key]) {
          return false;
        }
      }
      return true;
    };
    const remaining = items.filter(item => !matches(item));
    const deletedCount = items.length - remaining.length;
    if (deletedCount > 0) {
      this._write(remaining);
    }
    return { deletedCount };
  }

  async countDocuments(query = {}) {
    const res = await this.find(query);
    return res.length;
  }
}

// Database client instantiation
const collections = {};
function getLocalModel(collectionName) {
  if (!collections[collectionName]) {
    collections[collectionName] = new LocalModel(collectionName);
  }
  return collections[collectionName];
}

module.exports = { getLocalModel };
