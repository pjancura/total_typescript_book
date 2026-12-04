type ButtonAttributes = {
    type: "button" | "submit" | "reset";
};

const modifyButtons = (attributes: ButtonAttributes[]) => {};

const buttonsToChange: ButtonAttributes[] = [
    {
        type: "button",
    },
    {
        type: "submit",
    }
];

modifyButtons(buttonsToChange);


const buttonsToChange2 = [
    {
        type: "button",
    },
    {
        type: "submit",
    }
];

modifyButtons(buttonsToChange2); // error because of typescript is translating the objects as {type: string} not the literals from the ButtonAttributes type
