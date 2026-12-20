# Assignment 1 — MongoDB Basics & Data Preparation
**Student:** Suyash Raj Sitlani  
**Roll number:** 075046  
**Domain:** Library lending and circulation (MetroReads)

## Business question
Which library branches and book categories should the library manager prioritise when reviewing currently overdue loans?

All records in this assignment are **synthetic** and generated for academic practice. They are not actual library records.

## What one document represents
- `branches`: one library branch.
- `books`: one catalogue title, assigned to a home branch.
- `members`: one library member.
- `loans`: one borrowing transaction connecting one member and one book.

## Data model and relationships
`loans.bookId` references `books.bookId`; `loans.memberId` references `members.memberId`; `books.branchId` and `members.homeBranchId` reference `branches.branchId`. The branch and member/book master data are separate collections because each entity is reused by many transactions. Small descriptive fields are kept in their owning documents rather than duplicated in every loan.

## Data dictionary
| Collection.field | Meaning | Type / unit | Allowed values / missing |
|---|---|---|---|
| branches.branchId | Unique branch key | string | BR + 2 digits; required |
| branches.branchName | Branch name | string | required |
| branches.city | City | string | required |
| books.bookId | Unique book key | string | BK + 3 digits; required |
| books.title | Catalogue title | string | required |
| books.author | Author label | string | required |
| books.category | Subject category | string | listed categories; required |
| books.publicationYear | Publication year | integer / year | 1900–current year; required |
| books.branchId | Home branch | string FK | must match branches; required |
| books.totalCopies | Number of copies | integer / copies | positive; required |
| members.memberId | Unique member key | string | MB + 4 digits; required |
| members.membershipType | Member category | string | Student, Faculty, Public |
| members.homeBranchId | Home branch | string FK | must match branches |
| members.joinedOn | Membership start | ISO date string | YYYY-MM-DD |
| members.isActive | Membership status | boolean | true / false |
| loans.loanId | Unique loan key | string | LN + 5 digits |
| loans.bookId / memberId | Referenced book/member | string FK | must resolve |
| loans.issuedAt / dueAt | Issue and due dates | ISO date string | YYYY-MM-DD |
| loans.returnedAt | Actual return date | ISO date string or null | null while not returned |
| loans.status | Loan state | string | Returned, Issued, Overdue |
| loans.fineAmount | Fine charged | number / INR | >= 0; zero permitted |

## Cleaning and validation log
Raw loans contain 502 rows; 500 unique loan IDs remain after removing 2 duplicate rows. Checks identified one negative fine, one status spelling variant, one invalid issue-date string, one broken member reference and one string-typed fine. The cleaning script standardises/corrects these fields and writes the clean collection. The invalid date is replaced with the documented synthetic fallback date `2025-01-01`; the broken member reference is mapped to the first valid member solely to retain a referentially valid synthetic example. In a real system these cases should be resolved against source records, not guessed.

| Check | Before | Action | After |
|---|---:|---|---:|
| Loan rows | 502 | remove duplicate loan IDs | 500 |
| Negative fine | 1 | set to 0 for synthetic exercise | 0 |
| Non-standard status | 1 | map `over due` to `Overdue` | 0 |
| Invalid issue date | 1 | replace with documented fallback | 0 |
| Broken member reference | 1 | map to valid synthetic member | 0 |
| Fine stored as string | 1 | cast to numeric | 0 |

## Run instructions
1. Install MongoDB Community Server and MongoDB Shell (`mongosh`).
2. From this folder, import the four clean JSON arrays using the four `mongoimport` commands documented at the top of `queries/01_import.js`.
3. Run `mongosh "mongodb://localhost:27017" queries/01_import.js` to confirm collection counts, then run `02_basic_queries.js` and `03_validation.js`.
4. The import script reads JSON files relative to this repository. If running from another directory, update the file paths in the script.

## Query coverage
The scripts demonstrate insertion/import, filters, projections, sorting, counts, relationship-aware `$lookup`, grouping and aggregation. Query results are stored in `results/` as expected-output guidance; rerun the scripts against MongoDB to reproduce them.

## Limitations
The dataset is synthetic, relatively small and designed for learning. The fallback correction for the deliberately malformed date/member key is not a production data-governance recommendation. No causal claims are made.
