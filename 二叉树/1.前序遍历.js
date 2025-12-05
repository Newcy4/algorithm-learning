/*
 * @Date: 2025-12-05 22:14:03
 * @LastEditors: Newcy4 newcy44@gmail.com
 * @LastEditTime: 2025-12-05 23:18:39
 * @FilePath: /算法学习/二叉树/1.前序遍历.js
 */
import tree1 from "./树例子/tree1.js";
// console.log(tree1);

function preorder(root) {
  if (!root) return;
  console.log("当前遍历的结点是:", root.val);
  preorder(root.left);
  preorder(root.right);
}

preorder(tree1.root);

console.log("答案是：", tree1.preorderAnswer);
