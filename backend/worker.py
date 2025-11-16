import time

# Глобальний список для симуляції витоку пам'яті
_leak_store = []

def cpu_heavy_work(n):
    """Проста CPU-інтенсивна робота: сума квадратів."""
    s = 0
    for i in range(1, max(2, int(n))+1):
        s += i * i
    return s

def memory_leak(size_mb, duration):
    """Симулює витік пам'яті."""
    chunk = "X" * 1024 * 1024  # ~1 MB
    added = 0
    end = time.time() + duration
    while time.time() < end:
        _leak_store.append(chunk)
        added += 1
        time.sleep(0.1)
    return f"leaked ~{added} MB"

def crash_now():
    """Навмисне викликає помилку."""
    raise RuntimeError("Intentional crash triggered")

def process_task(data, mode="normal", duration=0):
    if mode == "crash":
        crash_now()

    if mode == "heavy":
        n = int(data) if isinstance(data, (int, float, str)) and str(data).isdigit() else 1000000
        n = min(n, 5_000_000)  # обмеження
        res = cpu_heavy_work(n)
        return {"type": "heavy", "input": n, "output": res}

    if mode == "leak":
        d = max(1, int(duration))
        leaked = memory_leak(size_mb=1, duration=d)
        return {"type": "leak", "duration": d, "info": leaked}

    # normal
    if isinstance(data, (int, float)) or (isinstance(data, str) and str(data).isdigit()):
        x = int(data)
        return {"type": "normal", "input": x, "output": x * x}
    else:
        s = str(data)
        return {"type": "normal", "input": s, "output": s.upper(), "len": len(s)}