const dangerousFunction = (arrayOfNumbers: number[]) => {
    arrayOfNumbers.pop();
    arrayOfNumbers.pop();
};

type Coordinate = [number, number];
const myHouse: Coordinate = [0,0];

dangerousfunction(
    // @ts-expect-error // red squiggly line under @ts-expect-error
    myHouse,
);

type Coordinate2 = readonly [number, number]
const myHouse2: Coordinate2 = [1,1]
// now dangerFunction is prevented from mutating the Coordinate2 type
dangerousFunction(myHouse2)

type AlbumAttributes = {
 status: "new-release" | "on-sale" | "staff-pick";
};

const albumAttributes: AlbumAttributes = {
    status: "on-sale",
};

// the `as const` assertion has made the entire object deeply read-only
// it is now inferred as the literal AlbumAttribute type "on-sale"
const albumAttributes2 = {
    status: "on-sale"
} as const;

albumAttributes2.status = "new-release";

// combining the variable annotation with the `as const` assertion 
// doesn't add anything, the variable annotation will win
const albumAttributes3: AlbumAttributes = {
    status: "new-release"
} as const;

const shelfLocations = Object.freeze({
    entrance: {
        status: "on-sale",
    },
    frontCounter: {
        status: "staff-pick",
    },
    endCap: {
        status: "new-release",
    },
});

// Object.freeze() only acts as a modifier to the first level
// of the object
// this is runtime immutability
shelfLocations.frontCounter = {status: "on-sale"};

shelfLocations.frontCounter.status = "new-release";

const shelfLocations2 = {
    entrance: {
        status: "on-sale",
    },
    frontCounter: {
        status: "staff-pick",
    },
    endCap: {
        status: "new-release",
    },
} as const;

// `as const` makes the object "deeply" readonly 
// this is type-level immutability
shelfLocations2.frontCounter = {status: "on-sale"};

shelfLocations2.frontCounter.status = "new-release";