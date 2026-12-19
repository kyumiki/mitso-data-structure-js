export default function removeKFromList(l, k) {
    const dummy = { value: null, next: l };
    let current = dummy;

    while (current.next) {
        if (current.next.value === k) {
            current.next = current.next.next;
        } else {
            current = current.next;
        }
    }

    return dummy.next;
}
