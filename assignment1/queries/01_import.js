// Import the JSON files from the assignment1 directory using mongoimport:
// mongoimport --db metroReads --collection branches --file data/clean/branches.json --jsonArray
// mongoimport --db metroReads --collection books    --file data/clean/books.json    --jsonArray
// mongoimport --db metroReads --collection members  --file data/clean/members.json  --jsonArray
// mongoimport --db metroReads --collection loans    --file data/clean/loans.json    --jsonArray
// Run this script after importing to confirm the collection counts.
const d = db.getSiblingDB("metroReads");
printjson({
  branches:d.branches.countDocuments(),
  books:d.books.countDocuments(),
  members:d.members.countDocuments(),
  loans:d.loans.countDocuments()
});
