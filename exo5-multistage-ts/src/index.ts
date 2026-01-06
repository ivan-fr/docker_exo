import express, { Request, Response } from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req: Request, res: Response) => {
    res.send('Hello from TypeScript Multi-Stage Docker Build!');
});

app.listen(port, () => {
    console.log(`TypeScript App running on port ${port}`);
});
