# Llama 3.1 with 8 billion weights, from its public settings
layers, heads, width = 32, 8, 128
each_number = 2

# A key and a value for every layer: that is the 2 in front
one_token = 2 * layers * heads * width * each_number
assert one_token == 131_072

for tokens in (4_096, 32_768, 131_072):
    print(f"{tokens:>7,} tokens on the desk: {tokens * one_token / 1e9:.1f} GB")
