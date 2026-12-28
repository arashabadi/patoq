memory = 16
others = 5
talk = 1.5
models = [("9 billion, 16 bits each", 9, 16), ("9 billion, about 5 bits", 9, 4.9),
          ("27 billion, about 5 bits", 27, 4.9), ("4 billion, about 5 bits", 4, 4.9)]


def size(billions, bits):
    return billions * bits / 8


assert size(8, 8) == 8
for name, billions, bits in models:
    need = size(billions, bits) + talk + others
    print(f"{name}: file {size(billions, bits):.1f} GB, all together {need:.1f} of {memory}:", "fits" if need <= memory else "too large")
