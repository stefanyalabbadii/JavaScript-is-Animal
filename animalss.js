const petsData = [
    {
        petName: "Stella",
        age: 7,
        weightInKilos: 24,
        breed: "Dalmation",
        imageSrc: "stella.jpg"    },
    {
        petName: "Cody",
        age: 8,
        weightInKilos: 22,
        breed: "Corgi",
        imageSrc: "cody.jpg"    },
    {
        petName: "Mango",
        age: 2,
        weightInKilos: 11,
        breed: "Persian",
        imageSrc: "mango.jpg"    },
    {
        petName: "Lucy",
        age: 4,
        weightInKilos: 35,
        breed: "Ball Python",
        imageSrc: "lucy.jpg"    },
    {
        petName: "Buhmie",
        age: 1,
        weightInKilos: 28,
        breed: "Bull-dog",
        imageSrc: "buhmie.jpg"    }
];

function showInfo() {
    const petNumInput = document.getElementById('petNum');
    const selectedPetInfo = document.querySelector('.selectedPetInfo');

    const petNum = parseInt(petNumInput.value) - 1;

    if (isNaN(petNum) || petNum < 0 || petNum >= petsData.length) {
        selectedPetInfo.textContent = "Invalid input. Please enter a valid pet number.";
        petImageContainer.innerHTML = "";
    } else {
        const pet = petsData[petNum];
        selectedPetInfo.textContent = `${pet.petName} the ${pet.breed} is ${pet.age} years old. This pet weighs ${pet.weightInKilos} kilos and is a ${pet.breed} breed.`;

        const petImage = document.createElement('img');
                petImage.src = pet.imageSrc;
                petImage.alt = `${pet.petName} Image`;
        
                petImageContainer.innerHTML = "";
                petImageContainer.appendChild(petImage);
    }
}