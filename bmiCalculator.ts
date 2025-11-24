/*
underweight < 18.5
normal 18.5 - 24.9
over: 25 - 29.9
obese >= 30

*/

const parseBMIArgs = (args: string[]) => {
    if (args.length < 4) {
        throw new Error('Not Enough arguments');
    }
    else if (args.length > 4) {
        throw new Error('Too many arguments');
    }

    console.log(Number(args[3]), Number(args[2]));

    if (!isNaN(Number(args[3])) && !isNaN(Number(args[2])) && Number(args[3]) > 0 && Number(args[2]) > 0) {
        return {
            height: Number(args[2]),
            weight: Number(args[3])
        };
    } else {
        throw new Error('Arguments are not valid height and weight');
    }
};
export const calculateBmi = (height: number, weight: number) => {
    const heightInMetres = height / 100;
    const bmi = weight / (heightInMetres ** 2);
    let bmiText;

    if (bmi < 18.5) {
        bmiText = 'Underweight';
    }
    else if (bmi >= 18.5 && bmi <= 24.9) {
        bmiText = 'Normal (healthy weight)';
    } else if (bmi >= 25 && bmi <= 29.9) {
        bmiText = 'Overweight';
    } else {
        bmiText = 'Obese';
    }

    return {
        weight,
        height,
        bmi: bmiText
    };
};

if (require.main === module) {
    try {
        const { height, weight } = parseBMIArgs(process.argv);
        console.log(calculateBmi(height, weight));

    } catch (error) {
        let errorMessage = 'Something unexpected happened.\n';
        if (error instanceof Error) {
            errorMessage += 'Error: ' + error.message;
        }
        console.log(errorMessage);
    }
}
