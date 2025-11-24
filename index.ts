import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises, isNumberArray } from './exerciseCalculator.ts';

const app = express();

app.use(express.json());

app.get('/hello', (_req, res) => {
    res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
    const {weight, height} = req.query;
    
    if (!isNaN(Number(weight)) && !isNaN(Number(height)) && Number(weight) > 0 && Number(height) > 0){
        res.json(calculateBmi(Number(height), Number(weight)));
    }else{
        res.status(400).json({error: "malformatted parameters"});
    }
});

app.post('/exercises', (req, res) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const {target, daily_exercises}: {target: number, daily_exercises: number[]} = req.body;

    if(!target || !daily_exercises){
        return res.status(400).send({error: 'missing parameters'});
    }
    else if(isNaN(Number(target)) || !isNumberArray(daily_exercises)){
       return  res.status(400).send({error: 'malformed parameters'});
    }

    const daily_hours_as_numbers = daily_exercises.map(dx =>  Number(dx));

    const results = calculateExercises(daily_hours_as_numbers, target);
    return res.json(results);
    
});


app.listen(3000, () => {
    console.log('app is listening at port 3000');
});