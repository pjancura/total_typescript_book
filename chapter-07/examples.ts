type ReadonlyAlbum = {
    readonly genre: string;
}

type MutableAlbum = {
    genre: string;
};

const readonlyAlbum: ReadonlyAlbum = {
    genre: "Jazz Rap",
};

const processAlbum = (album: MutableAlbum) => {
    album.genre = "Pop Punk";
};
processAlbum(readonlyAlbum)

