// No process here: only look at what travels in the channel
workflow {
    greetings_array = ['Hello', 'Bonjour', 'Hola']

    channel.of(greetings_array)
        .view { it -> "one packet: ${it}" }

    channel.of(greetings_array)
        .flatten()
        .view { it -> "opened: ${it}" }

    // The other operators from the text
    counts = channel.of(['mouse_1', 12], ['mouse_2', 7], ['mouse_1', 15])
    groups = channel.of(['mouse_1', 'treated'], ['mouse_2', 'control'])

    counts.filter { name, n -> n > 10 }.view { it -> "filter: ${it}" }
    counts.map { name, n -> n * 2 }.collect().view { it -> "map, then collect: ${it}" }
    counts.groupTuple().view { it -> "groupTuple: ${it}" }
    counts.groupTuple().join(groups).view { it -> "join: ${it}" }
}
