notebook = {1: "count = 10", 2: "count = count * 2", 3: "result = count + 1"}


def run(order):
    memory = {}
    for number in order:
        exec(notebook[number], memory)
    return memory["result"]


assert run([1, 2, 3]) == run([1, 2, 3])
print("from top to bottom:", run([1, 2, 3]))
print("cell 2 pressed twice:", run([1, 2, 2, 3]))
print("cell 2 forgotten:", run([1, 3]))
