type ButtonAttributes = {
    type: "button" | "submit" | "reset";
};

const modifybuttons = (attributes: readonly ButtonAttributes[]) => {};

const buttonstoChange = [
    {
        type: "button",
    },
    {
        type: "submit",
    },
] as const;

modifybuttons(buttonstoChange);

const buttonsToChange2 = [
    {
        type: "button",
    } as const,
    {
        type: "submit",
    } as const,
]

modifybuttons(buttonsToChange2)

// the book says this should work, but it now throws an error
buttonsToChange2.push({
    type: "smashing",
})

const buttonsToChange3 = [
    {
        type: "button" as const,
    },
    {
        type: "submit" as const
    }
]

// buttonsToChange3 is still typed narrowly enough to satisfy modifybuttons()
modifybuttons(buttonsToChange3)