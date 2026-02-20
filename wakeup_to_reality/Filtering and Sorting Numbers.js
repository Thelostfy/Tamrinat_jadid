let SavedNumbers = [];

function bobbleSort(Adad) {
    for (let i = 0; i < Adad.length; i++) {
        for (let j = 0; j < Adad.length - i - 1; j++) {
            if (Adad[j] > Adad[j + 1]) {
                let temp = Adad[j];
                Adad[j] = Adad[j + 1];
                Adad[j + 1] = temp;
            }
        }
    }
    return Adad;
}


function purifyNumbers(numbers) {
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] < 10) {
            numbers.splice(i, 1);
            i--;
        }

        else {

            numbers[i] = numbers[i] * 2;
        }
    }
    bobbleSort(numbers);
    SavedNumbers.push(numbers);
    console.log(SavedNumbers);

}
purifyNumbers([3, 12, 5, 20, 8]);