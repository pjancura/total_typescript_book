class Album {
    title: string;
    artist: string;
    releaseYear: number;
}

// needs to add constructor
class Album2 {
    title: string;
    artist: string;
    releaseYear: number;

    constructor() {
        this.title = "Loop Finding Jazz Records";
        this.artist = "Jan Jelinek";
        this.releaseYear = 2001;
    }
}

const loopfindingJazzrecords = new Album2()

console.log(loopfindingJazzrecords.title);

// with constructor arguments
class Album3 {
    title: string;
    artist: string;
    releaseYear: number;

    constructor(opts: {title: string; artist: string; releaseYear: number}) {
        this.title = opts.title;
        this.artist = opts.artist;
        this.releaseYear = opts.releaseYear;
    }
}

const loopFindingJazzRecords3 = new Album3({
    title: "Loop Finding Jazz Rrecords",
    artist: "Jan Jelinek",
    releaseYear: 2001,
})

console.log(loopFindingJazzRecords3.artist)

function printAlbumInfo(album: Album) {
    console.log(
        `${album.title} by ${album.artist}, released in ${album.releaseYear}`
    );
};

printAlbumInfo(loopFindingJazzRecords3)

class Album4 {
    title: string = "Unknown Album";
    artist: string = "Unknown Artist";
    releaseYear: number = 0;
}

class ReadonlyAlbum {
    readonly title: string;
    readonly artist: string;
    readonly releaseYear: number;
}

// fix the red squigglies from above by using the optional modifier on the fields
class OptionalAlbum {
    title?: string;
    artist?: string;
    releaseYear?: number;
}

class PrivateAlbum {
    private rating = 0;
}

const loopFindingJazzRecordsPrivate = new PrivateAlbum();

// invalid call because rating is private
// could be suppressed @ts-ignore
console.log(loopFindingJazzRecordsPrivate.rating);

// new functionality in ECMAScript
// the # makes it truly private
// not event the @ts-ignore will override
class TrulyPrivateAlbum {
    #rating = 0;
}

const loopFindingJazzRecordsPrivateTruly = new TrulyPrivateAlbum()

// console.log(loopFindingJazzRecordsPrivateTruly.#rating);
// console.log(loopFindingJazzRecordsPrivateTruly['#rating']);

class Album5 {
    title?: string;
    artist?: string;
    releaseYear?: number;

    constructor(opts: {title: string; artist: string; releaseYear: number}) {
        this.title = opts.title;
        this.artist = opts.artist;
        this.releaseYear = opts.releaseYear;
    }

    printAlbumInfo() {
        console.log(
            `${this.title} by ${this.artist}, released in ${this.releaseYear}`
        );
    };
}

const loopFindingJazzRecords5 = new Album5({
    title: "Loop Finding Jazz Rrecords",
    artist: "Jan Jelinek",
    releaseYear: 2001,
});

loopFindingJazzRecords5.printAlbumInfo();


