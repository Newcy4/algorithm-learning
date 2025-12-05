/*
 * @Date: 2025-12-05 22:42:34
 * @LastEditors: Newcy4 newcy44@gmail.com
 * @LastEditTime: 2025-12-05 23:21:26
 * @FilePath: /算法学习/二叉树/树例子/tree1.js
 */
function TreeNode(val) {
  this.val = val;
  this.left = this.right = null;
}

const nodeA = new TreeNode("A");
const nodeB = new TreeNode("B");
const nodeC = new TreeNode("C");
const nodeD = new TreeNode("D");
const nodeE = new TreeNode("E");
const nodeF = new TreeNode("F");

nodeA.left = nodeB;
nodeA.right = nodeC;
nodeB.left = nodeD;
nodeB.right = nodeE;
nodeC.right = nodeF;

export default {
  root: nodeA,
  preorderAnswer: "ABDECF",
  inorderAnswer: "DBEACF",
  postorderAnswer: "DEBFCA",
};
