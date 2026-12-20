# Assignment 2

Loan review and closure analytics using MongoDB aggregation.

## Contents

- dataset/Loans.json and Branches.json — supplied cleaned data and branch lookup
- queries/00_validate.js — counts, status distribution and reference checks
- queries/01_branch_reviews.js — branch review concentration
- queries/02_closure_by_year.js — closure by start year and rate availability
- output/ — calculated CSV summaries
- Business_Analysis.md — findings and limitations

## Run

Use a local MongoDB instance or your own configured connection. The following commands use a separate database named Loan_Assignment2. Run from this folder.

~~~powershell
mongoimport --uri "mongodb://localhost:27017" --db Loan_Assignment2 --collection Loans --jsonArray --file dataset/Loans.json
mongoimport --uri "mongodb://localhost:27017" --db Loan_Assignment2 --collection Branches --jsonArray --file dataset/Branches.json
mongosh "mongodb://localhost:27017/Loan_Assignment2" --file queries/00_validate.js
mongosh "mongodb://localhost:27017/Loan_Assignment2" --file queries/01_branch_reviews.js
mongosh "mongodb://localhost:27017/Loan_Assignment2" --file queries/02_closure_by_year.js
~~~

Import once into an empty database to avoid duplicate documents. For Atlas, substitute your connection URI privately. Keep credentials out of submissions.

## Submission notes

The provided course and GitHub links could not be accessed during preparation. This package follows the structure of the locally available Assignment 2 example. Confirm any course-specific naming, screenshot or submission requirements against the course page. Results were calculated directly from the JSON files. MongoDB execution and screenshots remain to be verified in your environment.

AI-use disclosure — OpenAI assistance was used to prepare the analysis, queries and write-up. Review the work and describe your own contribution accurately before submission.
