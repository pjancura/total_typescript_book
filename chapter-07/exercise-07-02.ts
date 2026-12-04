function printNames(names: string[]) {
    for (const name of names) {
        console.log(name);
    };

    names.push("John");

    names[0] = "Billy";
};

// now the string[] is immutable and the modifications on lines 17 and 19 will no longer work
function printNames2(names: readonly string[]) {
    for (const name of names) {
        console.log(name);
    };

    names.push("John");

    names[0] = "Billy";
};


function printNames3(names: ReadonlyArray<string[]>) {
    for (const name of names) {
        console.log(name);
    };

    names.push("John");

    names[0] = "Billy";
};