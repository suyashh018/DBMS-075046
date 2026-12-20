const loans = db.getCollection("Loans");
loans.aggregate([
 {$group:{_id:{$substrBytes:["$start_date",0,4]},loans:{$sum:1},closed:{$sum:{$cond:[{$eq:["$loan_status","closed"]},1,0]}}}},
 {$project:{_id:0,year:"$_id",loans:1,closed:1,closure_rate_pct:{$round:[{$multiply:[100,{$divide:["$closed","$loans"]}]},2]}}},
 {$sort:{year:1}}
]).forEach(r=>printjson(r));
// Rate association cannot be estimated without a recorded interest rate.
printjson({loans_with_numeric_interest_rate:loans.countDocuments({interest_rate:{$type:"number"}})});
