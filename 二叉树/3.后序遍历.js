/*
 * @Date: 2025-12-05 22:14:23
 * @LastEditors: Newcy4 newcy44@gmail.com
 * @LastEditTime: 2025-12-05 23:19:52
 * @FilePath: /算法学习/二叉树/3.后序遍历.js
 */
import tree1 from "./树例子/tree1.js";
// console.log(tree1.root);
function postorder(root) {
  if (!root) return;
  postorder(root.left);
  postorder(root.right);
  console.log("当前遍历的结点是:", root.val);
}

postorder(tree1.root);

console.log("答案是：", tree1.postorderAnswer);
