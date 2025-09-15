// Rome's App
// Relaxing Coloring Books
// Like Happy Color, this app is where users can find a drawing and fill it in with colors. Each section has a specific color assigned
// to it. Users can find certain types of drawings they want, like nature, food, or animals. When coloring, users also have a choice 
// to organize the colors while drawing, by either from darkest to lightest, lightest to darkest, hues (reds, pinks, orange, yellows, etc.),
// or by grouped objects in the drawing.

let input = require('readline-sync');

let deerDrawing = {
    name: 'Deer Frolicking in the Woods',
    category: 'animals',
    colors: ['#bf8946', '#b9bf46', '#fceede', '#1c1915']            // Colors for the painting, I put only 4 for now. They're in hexadecimal.
}

let flowerDrawing = {
    name: 'Marigolds in a Pot',
    category: 'nature',
    colors: ['#f2c933ff', '#f57c25ff', '#87e22cff', '#357e10ff']     // Colors for the painting, I put only 4 for now. They're in hexadecimal.
}

let bubblegumParty = {
    name: 'Bubblegum Party',
    category: 'cartoon',
    colors: ['#f233b6ff', '#ffb2ecff', '#588aefff', '#a85de9ff']     // Colors for the painting, I put only 4 for now. They're in hexadecimal.
}

let allDrawings = [
    deerDrawing,
    flowerDrawing,
    bubblegumParty,
    {
        name: 'Michigan Lakeside',
        category: 'nature',
        colors: ['#2569c2ff', '#76b8ffff', '#e7c797ff', '#b68554ff']
    }
];

let user = {
    name: 'Rome',
    inProgress: [flowerDrawing, deerDrawing],
    completed: [],
};

let drawingCategories = ['nature', 'animals', 'cartoons'];


// Intro to program. Since it's just JavaScript, the user can only interact using readline-sync for now.
console.log("Welcome to Relaxing Coloring Books!\n");
let newOrInProgress = input.question('Do you want to start a new drawing, or continue one in progress? (Answer "new" or "in progress"):  ');

if (newOrInProgress == 'in progress') {
    if (user.inProgress) {
        console.log('\nGreat! Choose one of your drawings to finish:  ');
        let inProgressArray = user.inProgress;
        inProgressArray.forEach(function (drawing, i) {
            console.log(`${i+1}.  ${drawing.name}`)
        });

        let drawingName = input.question();
        let selectedDrawing = inProgressArray.filter((drawing) => drawing.name == drawingName);
        // This is supposed to return the option you selected for the drawing you want to finish. 

        console.log("You selected " + selectedDrawing.name);
    }
} else if (newOrInProgress == 'new') {
    console.log('\nOoooo. Which one do you want to start?:  ');

    // FOR each DRAWING in allDrawings:
    //      Check IF
    //          DRAWING is NOT in user.inProgress   
    //          RETURN list of DRAWINGS that are NOT in user.inProgress
}
