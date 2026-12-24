"""Runs every pattern drill in src/data/ladders.json. Called by scripts/validate-drills.mjs.

trace   the answer is exactly what the code prints
blank   only the right option prints the expected output
bug     the code is wrong as shown and right with the fix
blocks  the lines work in the given order and every accepted order; the trap line never does
"""
import contextlib
import io
import json
import sys


class Limit(Exception):
    pass


def run(code, limit=20000):
    out = io.StringIO()
    steps = 0

    def trace(frame, event, arg):
        nonlocal steps
        steps += 1
        if steps > limit:
            raise Limit()
        return trace

    try:
        program = compile(code, "<drill>", "exec")
    except SyntaxError:
        return "ERR SyntaxError"
    try:
        with contextlib.redirect_stdout(out):
            sys.settrace(trace)
            try:
                exec(program, {"__name__": "drill"})
            finally:
                sys.settrace(None)
    except Limit:
        return "ERR timeout"
    except BaseException as error:
        return "ERR " + type(error).__name__
    return "\n".join(line.rstrip() for line in out.getvalue().strip().split("\n"))


def problems(ladder, drill):
    head = ladder.get("setup", "") + "\n"
    kind = drill["kind"]
    if kind == "trace":
        got = run(head + drill["code"])
        if got != drill["answer"]:
            yield f"prints {got!r}, not {drill['answer']!r}"
        if drill["answer"] in drill["wrong"]:
            yield "the answer is also listed as wrong"
    elif kind == "blank":
        for option in [drill["answer"], *drill["wrong"]]:
            right = run(head + drill["code"].replace("____", option)) == drill["output"]
            if right != (option == drill["answer"]):
                yield f"option {option!r} {'also works' if right else 'does not work'}"
    elif kind == "bug":
        lines = drill["code"].split("\n")
        if run(head + drill["code"]) == drill["output"]:
            yield "works without the fix"
        lines[drill["line"]] = drill["fix"]
        if run(head + "\n".join(lines)) != drill["output"]:
            yield "the fix does not work"
    elif kind == "blocks":
        head += drill.get("setup", "") + "\n"

        def works(lines):
            return run(head + "\n".join(lines) + "\n" + drill["test"]) == drill["output"]

        for order in [drill["lines"], *drill.get("accept", [])]:
            if not works(order):
                yield "an accepted order does not work"
        for trap in drill["extra"]:
            for i in range(1, len(drill["lines"])):
                if works([*drill["lines"][:i], trap, *drill["lines"][i + 1:]]):
                    yield f"the trap line works in place of line {i + 1}"
    else:
        yield f"unknown kind {kind}"


ladders = json.load(open(sys.argv[1], encoding="utf-8"))
ids = [d["id"] for ladder in ladders for d in ladder["drills"]]
errors = [f"duplicate id {i}" for i in sorted({i for i in ids if ids.count(i) > 1})]
for ladder in ladders:
    for drill in ladder["drills"]:
        errors += [f"{drill['id']}: {p}" for p in problems(ladder, drill)]
print(json.dumps({"drills": len(ids), "errors": errors}))
