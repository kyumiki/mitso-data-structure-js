import { Node } from '../extensions/list-tree.js';

export default class BinarySearchTree {
    constructor() {
        this._root = null;
    }

    root() {
        return this._root;
    }

    add(data) {
        const node = new Node(data);
        if (!this._root) {
            this._root = node;
            return;
        }

        let current = this._root;
        while (true) {
            if (data < current.data) {
                if (!current.left) {
                    current.left = node;
                    return;
                }
                current = current.left;
            } else if (data > current.data) {
                if (!current.right) {
                    current.right = node;
                    return;
                }
                current = current.right;
            } else {
                return;
            }
        }
    }

    has(data) {
        return this.find(data) !== null;
    }

    find(data) {
        let current = this._root;
        while (current) {
            if (data === current.data) return current;
            current = data < current.data ? current.left : current.right;
        }
        return null;
    }

    remove(data) {
        this._root = this._removeNode(this._root, data);
    }

    _removeNode(node, data) {
        if (!node) return null;

        if (data < node.data) {
            node.left = this._removeNode(node.left, data);
            return node;
        }

        if (data > node.data) {
            node.right = this._removeNode(node.right, data);
            return node;
        }

        if (!node.left) return node.right;
        if (!node.right) return node.left;

        let minRight = node.right;
        while (minRight.left) minRight = minRight.left;

        node.data = minRight.data;
        node.right = this._removeNode(node.right, minRight.data);
        return node;
    }

    min() {
        if (!this._root) return null;
        let current = this._root;
        while (current.left) current = current.left;
        return current.data;
    }

    max() {
        if (!this._root) return null;
        let current = this._root;
        while (current.right) current = current.right;
        return current.data;
    }
}