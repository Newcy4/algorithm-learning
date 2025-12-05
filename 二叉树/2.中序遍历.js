/*
 * @Date: 2025-12-05 22:14:11
 * @LastEditors: Newcy4 newcy44@gmail.com
 * @LastEditTime: 2025-12-05 23:19:31
 * @FilePath: /算法学习/二叉树/2.中序遍历.js
 */
import tree1 from "./树例子/tree1.js";
// console.log(tree1.root);
function inorder(root) {
  if (!root) return;
  inorder(root.left);
  console.log("当前遍历的结点是:", root.val);
  inorder(root.right);
}

inorder(tree1.root);

console.log("答案是：", tree1.inorderAnswer);
