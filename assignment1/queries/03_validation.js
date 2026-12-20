const d = db.getSiblingDB("metroReads");
printjson({
  duplicateLoanIds:d.loans.aggregate([{$group:{_id:"$loanId",n:{$sum:1}}},{$match:{n:{$gt:1}}},{$count:"duplicateKeys"}]).toArray(),
  invalidFines:d.loans.countDocuments({fineAmount:{$lt:0}}),
  invalidStatuses:d.loans.countDocuments({status:{$nin:["Returned","Issued","Overdue"]}}),
  brokenBookReferences:d.loans.aggregate([{$lookup:{from:"books",localField:"bookId",foreignField:"bookId",as:"b"}},{$match:{b:{$eq:[]}}},{$count:"broken"}]).toArray(),
  brokenMemberReferences:d.loans.aggregate([{$lookup:{from:"members",localField:"memberId",foreignField:"memberId",as:"m"}},{$match:{m:{$eq:[]}}},{$count:"broken"}]).toArray()
});
