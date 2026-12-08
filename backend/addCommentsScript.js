const fs = require('fs');
const glob = require('glob');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const path = require('path');

const files = [
  ...glob.sync(path.join(__dirname, '**/*.js'), { ignore: [path.join(__dirname, 'node_modules/**'), path.join(__dirname, 'addCommentsScript.js')] }),
  ...glob.sync(path.join(__dirname, '../frontend/src/**/*.{js,jsx}'))
];

files.forEach(file => {
  const code = fs.readFileSync(file, 'utf-8');
  let ast;
  try {
    ast = parser.parse(code, {
      sourceType: 'module',
      plugins: ['jsx']
    });
  } catch(e) {
    console.error(`Error parsing ${file}:`, e.message);
    return;
  }

  const inserts = [];

  const addComment = (astPath, name) => {
    const node = astPath.node;
    if (!name) name = 'AnonymousFunction';
    
    // Target the outermost statement/declaration for cleaner comments
    let targetNode = node;
    let targetPath = astPath;
    
    if (astPath.parentPath.isVariableDeclarator()) {
      targetPath = astPath.parentPath.parentPath; // VariableDeclaration (const/let)
      targetNode = targetPath.node;
    } else if (astPath.parentPath.isObjectProperty()) {
      targetPath = astPath.parentPath;
      targetNode = targetPath.node;
    }
    
    // Skip inline JSX functions entirely to prevent breaking JSX syntax (e.g. onClick={() => {}})
    let current = targetPath;
    while(current) {
        if (current.isJSXElement() || current.isJSXExpressionContainer() || current.isJSXAttribute()) {
            return;
        }
        current = current.parentPath;
    }

    // Check if already commented
    if (targetNode.leadingComments && targetNode.leadingComments.some(c => c.value.includes('🟢 FUNCTION:'))) {
        return;
    }

    inserts.push({
      line: targetNode.loc.start.line,
      name: name
    });
  };

  traverse(ast, {
    FunctionDeclaration(astPath) {
      addComment(astPath, astPath.node.id ? astPath.node.id.name : 'Anonymous');
    },
    ArrowFunctionExpression(astPath) {
      let name = 'AnonymousArrow';
      if (astPath.parentPath.isVariableDeclarator() && astPath.parentPath.node.id.name) {
        name = astPath.parentPath.node.id.name;
      } else if (astPath.parentPath.isObjectProperty() && astPath.parentPath.node.key.name) {
        name = astPath.parentPath.node.key.name;
      }
      addComment(astPath, name);
    },
    FunctionExpression(astPath) {
      let name = astPath.node.id ? astPath.node.id.name : 'AnonymousExpr';
      if (astPath.parentPath.isVariableDeclarator() && astPath.parentPath.node.id.name) {
        name = astPath.parentPath.node.id.name;
      } else if (astPath.parentPath.isObjectProperty() && astPath.parentPath.node.key.name) {
        name = astPath.parentPath.node.key.name;
      }
      addComment(astPath, name);
    },
    ClassMethod(astPath) {
      addComment(astPath, astPath.node.key.name);
    },
    ObjectMethod(astPath) {
      addComment(astPath, astPath.node.key.name);
    }
  });

  // Sort descending by line
  inserts.sort((a, b) => b.line - a.line);
  
  // Deduplicate lines
  const uniqueInserts = [];
  inserts.forEach(ins => {
     if (!uniqueInserts.find(u => u.line === ins.line)) {
         uniqueInserts.push(ins);
     }
  });

  if (uniqueInserts.length === 0) return;

  let lines = code.split('\n');
  uniqueInserts.forEach(ins => {
    const lineIndex = ins.line - 1;
    const match = lines[lineIndex].match(/^(\s*)/);
    const indent = match ? match[1] : '';
    lines.splice(lineIndex, 0, `${indent}// 🟢 FUNCTION: ${ins.name} - automatically identified`);
  });

  fs.writeFileSync(file, lines.join('\n'));
  console.log(`Updated ${file} (${uniqueInserts.length} functions)`);
});
