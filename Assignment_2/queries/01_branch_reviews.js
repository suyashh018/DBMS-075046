const loans = db.getCollection("Loans");
const total = loans.countDocuments({});
const reviews = loans.countDocuments({loan_status:"under_review"});
const pct = (a,b) => b ? Math.round(10000*a/b)/100 : null;
loans.aggregate([
 {$group:{_id:"$branch_id",loans:{$sum:1},reviews:{$sum:{$cond:[{$eq:["$loan_status","under_review"]},1,0]}}}},
 {$lookup:{from:"Branches",localField:"_id",foreignField:"branch_id",as:"branch"}},
 {$project:{_id:0,branch_id:"$_id",branch_name:{$ifNull:[{$arrayElemAt:["$branch.branch_name",0]},"Unknown"]},loans:1,reviews:1}}
]).toArray().map(r=>({...r,review_rate_pct:pct(r.reviews,r.loans),review_share_pct:pct(r.reviews,reviews),portfolio_share_pct:pct(r.loans,total),lift:reviews ? Math.round(100*(r.reviews/r.loans)/(reviews/total))/100 : null}))
 .sort((a,b)=>b.lift-a.lift).forEach(r=>printjson(r));
