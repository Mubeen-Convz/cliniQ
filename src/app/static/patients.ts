export type PatientGradient = 'red' | 'blue' | 'green' | 'orange';

export type Patient = {
    name: string;
    gender: 'Female' | 'Male';
    taj: string;
    age: number;
    dob: string;
    maidenName: string;
    ecgs: number;
    lastECG: string;
    gradient: PatientGradient;
    location: string;
};

export const PATIENTS: Patient[] = [
    {name: 'Nagy Erzsébet', gender: 'Female', taj: '045 218 738', age: 72, dob: '1954.03.12', maidenName: 'Fehér Ilona', ecgs: 3, lastECG: '2025-11-03', gradient: 'red', location: 'Szeged' },
    {name: 'Nagy István', gender: 'Male', taj: '031 775 248', age: 76, dob: '1950.01.07', maidenName: 'Tóth Rozália', ecgs: 5, lastECG: '2026-09-22', gradient: 'blue', location: 'Algyő' },
    {name: 'Tóth László', gender: 'Male', taj: '112 903 458', age: 65, dob: '1961.08.02', maidenName: 'Kun Margit', ecgs: 2, lastECG: '2026-09-24', gradient: 'green', location: 'Szeged' },
    {name: 'Szabó Gábor', gender: 'Male', taj: '074 551 902', age: 47, dob: '1978.11.21', maidenName: 'Lakatos Éva', ecgs: 1, lastECG: '2026-09-24', gradient: 'red', location: 'Szeged' },
    {name: 'Kiss Mária', gender: 'Male', taj: '029 664 117', age: 77, dob: '1949.05.30', maidenName: 'Balogh Anna', ecgs: 9, lastECG: '2026-09-24', gradient: 'orange', location: 'Kiskundorozsma' },
];