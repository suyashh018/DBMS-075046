const d = db.getSiblingDB("metroReads");
print("Overdue loans (selected fields)");
printjson(d.loans.find({status:"Overdue"},
  {_id:0,loanId:1,bookId:1,memberId:1,dueAt:1,fineAmount:1}).limit(10).toArray());
print("Highest fines");
printjson(d.loans.find({}, {_id:0,loanId:1,fineAmount:1,status:1})
  .sort({fineAmount:-1}).limit(10).toArray());
print("Loan counts by status");
printjson(d.loans.aggregate([{$group:{_id:"$status",loans:{$sum:1}}},{$sort:{loans:-1}}]).toArray());
print("Overdue loan details with book and member");
printjson(d.loans.aggregate([
  {$match:{status:"Overdue"}},
  {$lookup:{from:"books",localField:"bookId",foreignField:"bookId",as:"book"}},{$unwind:"$book"},
  {$lookup:{from:"members",localField:"memberId",foreignField:"memberId",as:"member"}},{$unwind:"$member"},
  {$project:{_id:0,loanId:1,dueAt:1,bookTitle:"$book.title",category:"$book.category",
    memberName:"$member.memberName",membershipType:"$member.membershipType",fineAmount:1}},
  {$limit:10}
]).toArray());
print("Overdue loans by branch and category");
printjson(d.loans.aggregate([
  {$match:{status:"Overdue"}},
  {$lookup:{from:"books",localField:"bookId",foreignField:"bookId",as:"book"}},{$unwind:"$book"},
  {$lookup:{from:"branches",localField:"book.branchId",foreignField:"branchId",as:"branch"}},{$unwind:"$branch"},
  {$group:{_id:{branch:"$branch.branchName",category:"$book.category"},
    overdueLoans:{$sum:1},fineExposureINR:{$sum:"$fineAmount"}}},
  {$sort:{overdueLoans:-1}}
]).toArray());
