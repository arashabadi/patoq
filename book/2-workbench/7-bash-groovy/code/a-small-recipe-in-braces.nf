// Groovy, the language under Nextflow. Braces hold a small recipe, the arrow says what goes in
workflow {
    def genes = ['CD3E', 'MS4A1', 'LYZ']
    println genes[0] + ' and ' + genes.size() + ' genes'

    println genes.collect { gene -> gene.toLowerCase() }         // do it to each one
    println genes.findAll { gene -> gene.length() > 3 }          // keep those that answer yes

    def sample = [id: 'mouse_1', paired: true]                   // a map: names and values
    println sample.id + ', paired: ' + sample.paired
    println(sample + [group: 'treated'])                         // a new map, with one thing more

    def reads = 0
    println reads ?: 'zero counts as no'                         // ?: means "or else"
    println sample.paired ? 'two files' : 'one file'             // question ? yes : no
}
