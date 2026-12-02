import sys
from decimal import Decimal, InvalidOperation

def process_marks(raw_input: str):
    tokens = raw_input.split(",")
    valid_marks = []
    passing_count = 0

    for token in tokens:
        cleaned = token.strip() # оширемиз барлык пробелдер осы кодта оны очистка жасаймыз керек емес пробел 
        if not cleaned:
            continue
        try:
            val = float(cleaned)
            exact = Decimal(cleaned)
        except (ValueError, InvalidOperation):
            continue

        # Use the original decimal value for decisions at the thresholds.
        if not exact.is_finite() or not 0 <= exact <= 100:
            continue
        valid_marks.append(int(val) if val.is_integer() else val)
        if exact >= 50:
            passing_count += 1

    count = len(valid_marks)
    if count == 0:
        print("NO VALID MARKS FOUND (")
        return

    avg = sum(valid_marks) / count
    highest = max(valid_marks)  
    lowest = min(valid_marks)

    pass_rate = (passing_count / count) * 100 # процент есептеймиз мысалы 3 5 * 100 = 60%

    print(f"Valid marks count: {count}")
    print(f"Average: {avg:.2f}")
    print(f"Highest:{highest}")
    print(f"Lowest:{lowest}")
    print(f"Pass rate:{pass_rate:.1f}%")
if __name__  == "__main__":
    if len(sys.argv) > 1:
        raw_input = " ".join(sys.argv[1:])
    else:
        try:
            raw_input = input("Enter marks (comma - seperated): ")
        except EOFError:
            print("No marks received on standard input.", file=sys.stderr)
            raise SystemExit(2)

    process_marks(raw_input)        

