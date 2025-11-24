interface calculateExerciseResult {
    periodLength: number
    trainingDays: number
    success: boolean
    rating: number
    ratingDescription: string
    target: number
    average: number
};

export const calculateExercises = (dailyHours: number[], targetAvg: number): calculateExerciseResult => {
    const periodLength = dailyHours.length;
    const trainingDays = dailyHours.filter(dh => dh !== 0).length;

    const totalHours = dailyHours.reduce((a, b) => a + b);
    const average = totalHours / periodLength;
    const success = average >= targetAvg ? true : false;
    let rating;
    let ratingDescription;

    if (average >= targetAvg) {
        rating = 3;
        ratingDescription = 'Nice Job! You met your target';
    }
    else if (average < targetAvg && average >= (0.5 * targetAvg)) {
        rating = 2;
        ratingDescription = 'Not bad but could be better';
    } else {
        rating = 1;
        ratingDescription = 'Not even close to the target, Try again';
    }

    return {
        periodLength,
        trainingDays,
        success,
        rating,
        ratingDescription,
        target: targetAvg,
        average
    };
};

const parseArgs = (args: string[]) => {
    if (args.length < 4) {
        throw new Error('Not Enough arguments');
    }

    const functionArgs = args.slice(2).map(a => {
        if (isNaN(Number(a))) throw new Error('All arguments must be numbers');
        return Number(a);
    });

    return {
        targetAvg: functionArgs[0],
        dailyHours: functionArgs.slice(1)
    };
};

if (require.main === module) {
    try {
        const { targetAvg, dailyHours } = parseArgs(process.argv);
        console.log(calculateExercises(dailyHours, targetAvg));
    } catch (error) {
        let errorMessage = 'Something unexpected happened.\n';
        if (error instanceof Error) {
            errorMessage += 'Error: ' + error.message;
        }
        console.log(errorMessage);
    }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const isNumberArray = (array: any[]) => {
    let returnBool = true;
    array.map(a => {
        if(isNaN(Number(a))){
            returnBool = false;
        }
    });
    return returnBool;
};

// console.log(calculateExercises([3,0,2, 4.5, 1, 3, 1], 2))