import { ListNode } from '../extensions/list-node.js';

export default class Queue {
    constructor() {
        this._head = null;
        this._tail = null;
    }

    getUnderlyingList() {
        return this._head;
    }

    enqueue(value) {
        const node = new ListNode(value);
        if (!this._head) {
            this._head = node;
            this._tail = node;
        } else {
            this._tail.next = node;
            this._tail = node;
        }
    }

    dequeue() {
        if (!this._head) return undefined;
        const value = this._head.value;
        this._head = this._head.next;
        if (!this._head) this._tail = null;
        return value;
    }
}