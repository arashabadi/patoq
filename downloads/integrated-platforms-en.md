---
title: "Work others can repeat"
lang: en
version: 2.0.3
exported: 2026-12-31
source: https://arashabadi.github.io/patoq/en/integrated-platforms.html
---

> PATOQ, version 2.0.3. Exported 2026-12-31. The interactive page: <https://arashabadi.github.io/patoq/en/integrated-platforms.html>

# How do you finish a job that is too long for one computer?

Split it into stations. Save the result at each one. Write down exactly how it was done.

## Nobody rode the whole way.

I’ll take you along the [Royal Road](https://www.livius.org/articles/concept/royal-road/) from Sardis in present-day Turkey to Susa in Iran. Imagine a relay race stretching some 1,550 miles. Drag the rider from one station to the next.

> **Mirza: Four people pass buckets to a fire. Nobody runs the whole way.**
>
> If one stumbles, only one bucket is spilled. Save the result at every station.

In [Herodotus’s account](https://lexundria.com/hdt/8.98/mcly), one rider hands the message to the next. The letter plays the part of a relay baton. What gets handed off in a data analysis?

What we hand on is a file with an agreed shape. FASTQ holds reads and their quality, BAM says where each read belongs on the genome, and a count table has genes on one side and samples on the other. Because the shapes are agreed, you can replace one rider by a better one and the rest of the road does not notice.

> **Mirza: You cook a big dinner and the salad goes wrong. You do not cook the rice again.**
>
> The pots that are ready stay ready. Only the salad, and the plate it belongs to, are made again.

A pipeline works in the same way: read, check, align, count, report. Every station saves its result. If one fails, you start again from there and not from the beginning.

A workflow manager such as Nextflow or Snakemake keeps the plan as a graph: which step needs which file. From that graph it knows what can run at the same time, what must wait, and what is already done. Change the counting step and it repeats counting and the report, but not the alignment that took all night. You will build one yourself in [the Nextflow lessons](https://arashabadi.github.io/patoq/en/nextflow-intro.html).

<img src="figures/road-en.svg" style="width:62.0%" alt="A message passing from station to station" />

``` python
# A tiny workflow manager: do a step only when its input or its text has changed
import hashlib
import json
import pathlib
import tempfile

folder = pathlib.Path(tempfile.mkdtemp())
(folder / "reads.txt").write_text("GATTACA\nGGNNCC\nTTTTAA\n")
diary = {}

steps = [
    ("check",  "reads.txt",  "clean.txt",  lambda t, v: "\n".join(r for r in t.split() if "N" not in r)),
    ("count",  "clean.txt",  "counts.txt", lambda t, v: json.dumps({r: len(r) if v == 1 else r.count("G") + r.count("C") for r in t.split()})),
    ("report", "counts.txt", "report.txt", lambda t, v: f"{len(json.loads(t))} good reads"),
]

def run(versions):
    for name, source, target, work in steps:
        text = (folder / source).read_text()
        version = versions.get(name, 1)
        mark = hashlib.sha256(f"{name}{version}{text}".encode()).hexdigest()
        if diary.get(name) == mark:
            print(f"  {name}: already done")
            continue
        (folder / target).write_text(work(text, version))
        diary[name] = mark
        print(f"  {name}: running")

print("first run");                      run({})
print("again");                          run({})
print("count G and C instead");         run({"count": 2})
print((folder / "report.txt").read_text())
```

What it printed when we ran it:

``` default
first run
  check: running
  count: running
  report: running
again
  check: already done
  count: already done
  report: already done
count G and C instead
  check: already done
  count: running
  report: running
2 good reads
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb#scrollTo=section-workflow-management-systems)

## It works on my computer.

The same data and the same code, but two different answers. The tools on the two computers have different versions.

A new version may change a default, repair a mistake, or round numbers in another way. A gene list can then gain or lose a few names although you did nothing wrong. This is why a methods section that says “we used the standard pipeline” cannot be repeated. Write the name, the version and the settings that you changed.

> **Mirza: The same recipe in two kitchens gives two cakes, because the ovens are not the same.**
>
> So do not send only the recipe. Send the oven too. A container is a recipe that travels with its oven.

Put the tools in a box and send the box together with the code. The answers match. The box is called a [container](https://docs.docker.com/get-started/). [Docker](https://docs.docker.com/get-started/) and Apptainer make them.

The recipe for the box is a short text file, and the finished box is called an image. A tag such as `latest` can point to a different image tomorrow, so name an exact version, or better the digest, a code made from the contents. The box carries the tools, not your data. It also does not fix randomness: a method that starts from random numbers still needs a fixed seed. Build a box yourself in [Conda and Docker](https://arashabadi.github.io/patoq/en/conda-docker.html).

<img src="figures/box-en.svg" style="width:62.0%" alt="Tools packed with the analysis" />

``` dockerfile
# Save this as "Dockerfile" beside a file called analysis.py, then:
#   docker build -t my-analysis:1.0 .
#   docker run --rm -v "$PWD":/work -w /work my-analysis:1.0
FROM python:3.12-slim
RUN pip install --no-cache-dir numpy==2.2.3 pandas==2.2.3
COPY analysis.py /app/analysis.py
CMD ["python", "/app/analysis.py"]
```

We have not run this one: it needs Docker.

``` python
# Write down what an answer depends on: tools, versions, data and the starting number
import hashlib
import json
import platform
import random
from importlib import metadata

data = "sample,count\nmouse_1,12\nmouse_2,7\n"
seed = 42

def version(tool):
    try:
        return metadata.version(tool)
    except metadata.PackageNotFoundError:
        return "not installed"

random.seed(seed)
record = {
    "python": platform.python_version(),
    "tools": {tool: version(tool) for tool in ("numpy", "pandas")},
    "data": hashlib.sha256(data.encode()).hexdigest()[:12],
    "seed": seed,
    "answer": round(random.gauss(0, 1), 4),
}
print(json.dumps(record, indent=2))
```

What it printed when we ran it:

``` default
{
  "python": "3.12.16",
  "tools": {
    "numpy": "2.2.6",
    "pandas": "2.2.3"
  },
  "data": "3938dab50ee1",
  "seed": 42,
  "answer": -0.1441
}
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb#scrollTo=section-devops-for-bioinformatics)

## Do twelve workers finish twelve times faster?

One worker has 24 small tasks. Each takes an hour. Starting and joining the results takes six more hours.

> **Mirza: Twelve friends peel the potatoes in no time. The pot still needs its hour to boil.**
>
> You can share the peeling, not the boiling. Look at what cannot be shared before you call more friends.

With twelve workers the middle becomes very short. The start and the end do not. So the whole job goes from 30 hours to 8, not to 2 and a half.

This limit is Amdahl’s law. Total time = the part that cannot be shared + the shared part ÷ workers. Here it is 6 + 24 ÷ 12 = 8 hours. Even with a million workers you never go below 6, so the job is at most five times faster. Before you ask for more machines, look for the six hours.

A cluster gives you many workers in one place. The cloud rents them to you by the hour. Try one small task first. Mistakes also run twelve times faster.

On a cluster you do not run the work directly. You write how many cores, how much memory and how much time a task needs, and a scheduler such as Slurm finds it a place. Ask for too little memory and the task is killed; ask for far too much and you wait in the queue. One finished test task tells you the right numbers. In the cloud, remember that storing and moving data costs money too.

<img src="figures/workers-en.svg" style="width:62.0%" alt="Many workers sharing one job" />

**Amdahl’s law**

``` math
T = A + \frac{B}{n}
```

Ten friends can peel the potatoes together. The oven still takes its hour.

- $`A`$: The hours that nobody can share: one step has to wait for the other.
- $`B`$: The hours of work that can be shared, for example one sample for each worker.
- $`n`$: The number of workers, or processors.
- $`\frac{B}{n}`$: The shared part gets smaller with every worker, but always more slowly.
- $`T`$: The whole time. It can never be shorter than A.

``` python
def hours(workers, alone=6, shared=24):
    """Amdahl's law: a part nobody can share, and a part that is divided."""
    return alone + shared / workers

for workers in (1, 2, 4, 12, 24, 1_000_000):
    t = hours(workers)
    print(f"{workers:9,} workers: {t:5.1f} hours, {hours(1) / t:.2f} times faster")
```

What it printed when we ran it:

``` default
        1 workers:  30.0 hours, 1.00 times faster
        2 workers:  18.0 hours, 1.67 times faster
        4 workers:  12.0 hours, 2.50 times faster
       12 workers:   8.0 hours, 3.75 times faster
       24 workers:   7.0 hours, 4.29 times faster
1,000,000 workers:   6.0 hours, 5.00 times faster
```

``` bash
#!/usr/bin/env bash
# Save as count.sbatch and send it with: sbatch count.sbatch
# This one only runs on a cluster, so our own check skips it
# It needs a cluster with Slurm. Ask yours for the names of its queues
#SBATCH --job-name=count
#SBATCH --array=1-24
#SBATCH --cpus-per-task=1
#SBATCH --mem=2G
#SBATCH --time=01:15:00
#SBATCH --output=logs/%x-%A-%a.out
set -euo pipefail

# samples.txt has one FASTQ file on each line, 24 lines. Make the folder logs first
file=$(sed -n "${SLURM_ARRAY_TASK_ID}p" samples.txt)
mkdir -p counts
echo "$file,$(( $(gzip -dc "$file" | wc -l) / 4 ))" > "counts/${SLURM_ARRAY_TASK_ID}.csv"
```

We have not run this one: it needs a cluster.

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb#scrollTo=section-high-performance-computing-hpc)

## A true chart that lies.

Two numbers: 96 and 98. The chart starts at zero, and the bars look almost the same. They are almost the same.

> **Mirza: Two brothers, almost the same height. Photograph only their hair, and one is a giant.**
>
> A bar without its feet is that photo. Look for the zero.

Move the start of the axis up. Not one number has changed, but the right bar now looks far taller.

Do the arithmetic. From 96 to 98 is about 2% more. If the axis starts at 95, the first bar has height 1 and the second height 3, so your eye reads “three times”. We compare bars by their length, so a bar must start at zero. Dots and lines are read by position, and there a cut axis can be honest, as long as you say so.

When you see bars, look at the bottom of the axis first. When you draw, show the single points too, so people can see what is behind the bar.

Two groups can have the same bar and look nothing alike: five points close together, or four low ones and a single very high one. Show the points when there are few, say what the thin line on the bar means (standard deviation, standard error or interval), and write how many independent samples there are. Choose colours that a colour-blind reader can tell apart. Red against green is the worst pair.

<img src="figures/axis-en.svg" style="width:62.0%" alt="The same two numbers on a stretched axis" />

``` python
values = {"A": 96, "B": 98}

for start in (0, 95):
    heights = {k: v - start for k, v in values.items()}
    ratio = heights["B"] / heights["A"]
    print(f"axis from {start}: B looks {ratio:.2f} times as tall as A")
    for k, h in heights.items():
        print("  ", k, "#" * round(40 * h / max(heights.values())))

# The same mean, two different stories
close = [49, 50, 50, 50, 51]
one_high = [30, 30, 30, 30, 130]
print(sum(close) / 5, sum(one_high) / 5)
```

What it printed when we ran it:

``` default
axis from 0: B looks 1.02 times as tall as A
   A #######################################
   B ########################################
axis from 95: B looks 3.00 times as tall as A
   A #############
   B ########################################
50.0 50.0
```

[Run it in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb#scrollTo=section-data-visualization-techniques)

## Now change it yourself

All the code of this lesson is in one notebook. Open it in Google Colab, run it from top to bottom, then change it.

[Open the notebook in Colab](https://colab.research.google.com/github/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb)

First guess what will happen. Then run it. A wrong guess teaches the most.

- **Repair the slow start: only 1 hour cannot be shared, not 6.**

  ``` default
  - alone=6, shared=24
  + alone=1, shared=29
  ```

  Twelve workers now need 3.4 hours instead of 8. We did not add one worker.

  The part nobody can share is often the best place to work. More machines only hide it.

- **Change the last step instead of the middle one.**

  ``` default
  - run({"count": 2})
  + run({"report": 2})
  ```

  Only the report runs again. Check and count are already done.

  A workflow manager follows what depends on what. If you can draw those arrows, you can predict every run.

[Colab](https://arashabadi.github.io/patoq/en/colab.html) is free and needs only a Google account. The same [notebook](https://github.com/arashabadi/patoq/blob/main/notebooks/integrated-platforms.ipynb) also runs in Jupyter. The files are in [`2-integrated-platforms/code/`](https://github.com/arashabadi/patoq/tree/main/book/5-deeper/2-integrated-platforms/code). To make the room for it, use `tools/envs/python.yml`. We ran them with Python 3.13, Bash 3.2.

## Try it yourself

Take one small analysis you did by hand. Write it as three steps, each reading one file and writing one file. Delete the last file and run it again.

If it comes back the same, you have built your first pipeline.

## Read the source

- [Nextflow enables reproducible computational workflows](https://doi.org/10.1038/nbt.3820)

  Di Tommaso and others. Nature Biotechnology, 2017

  Pipelines that give the same answer on every computer.

- [Sustainable data analysis with Snakemake](https://doi.org/10.12688/f1000research.29032.2)

  Mölder and others. F1000Research, 2021

  Another way to write pipelines, close to Python.

- [Bioconda: sustainable and comprehensive software distribution for the life sciences](https://doi.org/10.1038/s41592-018-0046-7)

  Grüning and others. Nature Methods, 2018

  Install biology tools without fighting your computer.

- [Beyond Bar and Line Graphs](https://doi.org/10.1371/journal.pbio.1002128)

  Weissgerber and others. PLOS Biology, 2015

  Why you should show the points behind the bars.

- [The FAIR Guiding Principles](https://doi.org/10.1038/sdata.2016.18)

  Wilkinson and others. Scientific Data, 2016

  How to share data so that others can really use it.

### Tools, courses and books

This list is in English.

### Version Control: Git & GitHub

The whole subject has [its own lesson](https://arashabadi.github.io/patoq/en/git-github.html).

#### Learning resources

- [git - the simple guide - no deep shit!](https://rogerdudler.github.io/git-guide/)
- [Git Tutorial - Medium by Jaaeehoonkim](https://medium.com/@jaaeehoonkim/git-tutorial-1-31d0b1db1940)
- The best and most reliable: [Free book of Pro Git](https://git-scm.com/book/en/v2)
- [GitHub documentation](https://docs.github.com/)
- YouTube and ChatGPT are your best friends!

<img src="figures/git-cheat-sheet.png" style="width:62.0%" alt="Git Cheat Sheet! PDF" />

### DevOps for Bioinformatics

> DevOps is a set of practices that combines software development (Dev) and operations (Ops) to improve collaboration and speed of delivery. Bioinformaticians need it to make their pipelines reproducible, scalable, and efficient.

#### Key Concepts

- Continuous Integration/Continuous Deployment (CI/CD)
- Infrastructure as Code (IaC)
- Container Orchestration
- Automated Testing
- Monitoring and Logging
- Reproducible Environments

#### Recommended Resources

- **Tools and Software**:
  - [Docker](https://www.docker.com/) - Containerization
  - [Singularity](https://sylabs.io/singularity/) - Container Platform for HPC
  - [Kubernetes](https://kubernetes.io/) - Container Orchestration
  - [GitHub Actions](https://github.com/features/actions) - CI/CD
  - [Terraform](https://www.terraform.io/) - Infrastructure as Code
  - [Prometheus](https://prometheus.io/) - Monitoring
  - [Grafana](https://grafana.com/) - Visualization and Monitoring
- **Learning Resources**:

#### Essential DevOps Skills for Bioinformaticians

1.  **Containerization**
    - Creating reproducible environments
    - Managing dependencies
    - Building and sharing containers
    - Example: Creating a Dockerfile for a bioinformatics pipeline
2.  **Workflow Management**
    - Nextflow/Snakemake for pipeline automation
    - Version control for workflows
    - Example: Setting up a CI/CD pipeline for genomic analysis
3.  **Infrastructure Management**
    - Cloud resource provisioning
    - Cost optimization
    - Example: Setting up a cloud-based analysis environment
4.  **Monitoring and Logging**
    - Tracking pipeline performance
    - Error handling and debugging
    - Example: Setting up monitoring for a production pipeline
5.  **Security Best Practices**
    - Data protection
    - Access control
    - Example: Implementing secure data transfer protocols

#### Common DevOps Workflows in Bioinformatics

1.  **Pipeline Development**

    ``` yaml
    # Example GitHub Actions workflow for testing a bioinformatics pipeline
    name: Pipeline Tests
    on: [push, pull_request]
    jobs:
      test:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v2
          - name: Run Tests
            run: |
              docker build -t mypipeline .
              docker run mypipeline test
    ```

2.  **Environment Management**

    ``` dockerfile
    # Example Dockerfile for a bioinformatics environment
    FROM continuumio/miniconda3
    RUN conda install -c bioconda -c conda-forge \
        bwa \
        samtools \
        bedtools
    ```

3.  **Infrastructure as Code**

    ``` hcl
    # Example Terraform configuration for cloud resources
    resource "aws_instance" "bioinfo_server" {
      ami           = "ami-0c55b159cbfafe1f0"
      instance_type = "t2.large"
      tags = {
        Name = "bioinfo-analysis-server"
      }
    }
    ```

#### Best Practices

1.  **Version Control**
    - Use Git for all code and configuration
    - Implement branching strategies
    - Document changes thoroughly
2.  **Testing**
    - Write unit tests for scripts
    - Implement integration tests
    - Use test data sets
3.  **Documentation**
    - Maintain README files
    - Document dependencies
    - Keep changelogs
4.  **Security**
    - Follow data protection guidelines
    - Implement access controls
    - Regular security audits
5.  **Performance**
    - Monitor resource usage
    - Optimize workflows
    - Implement caching strategies

### Workflow Management Systems

#### Key Concepts

- Pipeline Automation
- Reproducible Analysis
- Resource Management
- Parallel Processing
- Error Handling

#### Recommended Resources

- **Tools and Software**:
  - [Nextflow](https://www.nextflow.io/) - Workflow Management System
  - [Snakemake](https://snakemake.readthedocs.io/) - Workflow Management System
  - [CWL](https://www.commonwl.org/) - Common Workflow Language
  - [WDL](https://openwdl.org/) - Workflow Description Language
- **Learning Resources**:
  - [Nextflow Training](https://www.nextflow.io/docs/latest/getstarted.html)
  - [Snakemake Tutorial](https://snakemake.readthedocs.io/en/stable/tutorial/tutorial.html)
  - [CWL User Guide](https://www.commonwl.org/user_guide/)

#### Essential Workflow Management Skills

1.  **Pipeline Design**
    - Modular workflow components
    - Parameter management
    - Error handling
    - Example: Creating a Nextflow script for RNA-seq analysis
2.  **Resource Optimization**
    - Parallel processing
    - Memory management
    - CPU utilization
    - Example: Configuring resource allocation in workflows
3.  **Integration with DevOps**
    - Containerization
    - Version control
    - CI/CD integration
    - Example: Setting up automated testing for workflows
4.  **Monitoring and Debugging**
    - Workflow execution tracking
    - Error reporting
    - Performance monitoring
    - Example: Implementing logging and monitoring in workflows

#### Common Workflow Patterns

1.  **Data Processing Pipeline**

    ``` groovy
    # Example Nextflow script for data processing
    #!/usr/bin/env nextflow

    params.input = "data/raw/*.fastq.gz"
    params.outdir = "results"

    process PROCESS_DATA {
      input:
      path reads

      output:
      path "*.processed", emit: processed

      script:
      """
      process_data.sh $reads > processed.txt
      """
    }

    workflow {
      reads = Channel.fromPath(params.input)
      PROCESS_DATA(reads)
    }
    ```

2.  **Parallel Analysis**

    ``` groovy
    # Example Nextflow script for parallel analysis
    #!/usr/bin/env nextflow

    process PARALLEL_ANALYSIS {
      input:
      path data

      output:
      path "*.results", emit: results

      script:
      """
      analyze.sh $data > results.txt
      """
    }

    workflow {
      data = Channel.fromPath("data/*.txt")
      PARALLEL_ANALYSIS(data)
    }
    ```

### SaaS Platforms

#### Key Concepts

- Cloud-Based Bioinformatics Tools
- Web-Based Analysis Platforms
- Collaborative Research Environments
- Data Sharing and Management
- Workflow Automation

#### Recommended Resources

- **Platforms**:
  - [Galaxy](https://galaxyproject.org/) - Web-based platform for data analysis
  - [BaseSpace](https://basespace.illumina.com/) - Illumina’s cloud platform
  - [DNAnexus](https://www.dnanexus.com/) - Cloud-based genomics platform
  - [Seven Bridges](https://www.sevenbridges.com/) - Biomedical data analysis platform
- **Learning Resources**:
  - [Galaxy Training Network](https://training.galaxyproject.org/)
  - [BaseSpace Learning Center](https://basespace.illumina.com/learn)

### Cloud Computing and Data Management

#### Key Concepts

- Cloud Infrastructure (AWS, GCP, Azure)
- Containerization (Docker, Singularity)
- Workflow Management
- Data Storage and Transfer
- Cost Optimization

#### Recommended Resources

- **Tools and Software**:
  - [AWS Genomics CLI](https://aws.amazon.com/genomics-cli/) - Genomics on AWS
  - [Terraform](https://www.terraform.io/) - Infrastructure as Code
  - [Nextflow](https://www.nextflow.io/) - Workflow Management
  - [S3FS](https://github.com/s3fs-fuse/s3fs-fuse) - S3 File System
- **Learning Resources**:
  - [AWS Genomics Workshop](https://aws.amazon.com/genomics/)
  - [Nextflow Training](https://www.nextflow.io/docs/latest/getstarted.html)

### High-Performance Computing (HPC)

#### Key Concepts

- Cluster Computing
- Parallel Processing
- Job Scheduling
- Resource Management
- Performance Optimization

#### Recommended Resources

- **Tools and Software**:
  - [SLURM](https://slurm.schedmd.com/) - Job Scheduler
  - [OpenMPI](https://www.open-mpi.org/) - Message Passing Interface
  - [HTCondor](https://htcondor.org/) - Distributed Computing
  - [Lmod](https://lmod.readthedocs.io/) - Environment Modules
- **Learning Resources**:
  - [HPC Carpentry](https://hpc-carpentry.org/)
  - [SLURM Documentation](https://slurm.schedmd.com/documentation.html)

### Data Visualization Techniques

#### Key Concepts

- Scientific Visualization
- Interactive Dashboards
- Statistical Graphics
- Network Visualization
- 3D Visualization

#### Recommended Resources

- **Tools and Software**:
  - [Plotly](https://plotly.com/) - Interactive Visualization
  - [Tableau](https://www.tableau.com/) - Data Visualization
  - [D3.js](https://d3js.org/) - Web-based Visualization
  - [BioRender](https://biorender.com/) - Scientific Illustration
- **Learning Resources**:

### Big Data Analysis

#### Key Concepts

- Distributed Computing
- Data Processing Frameworks
- Machine Learning at Scale
- Real-time Analytics
- Data Warehousing

#### Recommended Resources

- **Tools and Software**:
  - [Apache Spark](https://spark.apache.org/) - Distributed Computing
  - [Hadoop](https://hadoop.apache.org/) - Distributed Storage
  - [Dask](https://dask.org/) - Parallel Computing
  - [Apache Kafka](https://kafka.apache.org/) - Stream Processing
- **Learning Resources**:
  - [Spark Documentation](https://spark.apache.org/docs/latest/)
  - [Dask Tutorial](https://tutorial.dask.org/)
