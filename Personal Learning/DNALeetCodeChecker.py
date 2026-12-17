def check(result, expected):
    s1 = set(expected)
    s2 = set(result)

    out = True
    
    for i in result:
        if i not in s1:
            print(f"{i} is incorrect")
            out = False
    
    for i in expected:
        if i not in s2:
            print(f"{i} is incorrect")
            out = False
    
    return out
        
def check_set(result, expected):
    s1 = set(expected)
    s2 = set(result)
    return s1 == s2

# ============================================== Input

res = ["CGCGGTTTTT","CGGTTTTTTT","CTGCGCGGTT","GCGCGGTTTT","GCGGTTTTTT","GTTTTTTTTT","TCTGCGCGGT","TGCGCGGTTT","TTCTGCGCGG","TTTCTGCGCG","TTTTCTGCGC","TTTTTCTGCG","TTTTTTTTTT"]
exp = ["TTTTTTTTTT","TTTTTCTGCG","TTTTCTGCGC","TTTCTGCGCG","TTCTGCGCGG","TCTGCGCGGT","CTGCGCGGTT","TGCGCGGTTT","GCGCGGTTTT","CGCGGTTTTT","GCGGTTTTTT","CGGTTTTTTT","GTTTTTTTTT","TTTTTTGTTT"]

# ============================================== Execution

isCorrect = check(res,exp)
isCorrect_S = check_set(res,exp)

# ============================================== Output

print(isCorrect) # Returns False
print(isCorrect_S) # Returns False

