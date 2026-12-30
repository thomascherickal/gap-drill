"""Runs the claims behind the Python and SQL starter cards. python3 tests/check-decks.py"""
import collections, io, sqlite3

def python_cards():
    try: {(1,): 1}; hash([])
    except TypeError: pass
    assert 1 in {1, 2}
    def add(x, items=[]): items.append(x); return items
    add(1); assert add(2) == [1, 2]
    a, b = [1], [1]; assert a == b and a is not b
    g = (i for i in range(3)); assert list(g) == [0, 1, 2] and list(g) == []
    with io.StringIO() as f: pass
    assert f.closed
    d = {}; assert d.get('k', 5) == 5 and 'k' not in d
    assert [x * x for x in range(4)] == [0, 1, 4, 9]
    assert not issubclass(KeyboardInterrupt, Exception)
    l = [2, 1]; assert sorted(l) == [1, 2] and l == [2, 1] and l.sort() is None and l == [1, 2]
    c = l; c.append(3); assert l == [1, 2, 3] and l.copy() is not l
    assert collections.Counter('aab')['a'] == 2
    assert list(enumerate('ab')) == [(0, 'a'), (1, 'b')]
    def deco(fn): return lambda: fn() + 1
    assert deco(lambda: 1)() == 2

def sql_cards():
    db = sqlite3.connect(':memory:', isolation_level=None)
    q = lambda s, *a: db.execute(s, a).fetchall()
    db.executescript('PRAGMA foreign_keys=ON; CREATE TABLE c(id INTEGER PRIMARY KEY, n TEXT);'
                     'CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INT REFERENCES c(id), team TEXT, score INT);'
                     "INSERT INTO c VALUES(1,'a'),(2,NULL); INSERT INTO orders VALUES(1,1,'x',5),(2,1,'x',9);")
    assert q('SELECT c.id, o.id FROM c LEFT JOIN orders o ON o.customer_id=c.id WHERE c.id=2') == [(2, None)]
    assert q('SELECT team FROM orders WHERE 1 GROUP BY team HAVING COUNT(*)>1') == [('x',)]
    assert q('SELECT COUNT(*) FROM c WHERE n = NULL') == [(0,)] and q('SELECT COUNT(*) FROM c WHERE n IS NULL') == [(1,)]
    assert q('SELECT COUNT(n), COUNT(*) FROM c') == [(1, 2)]
    assert len(q('SELECT 1 UNION ALL SELECT 1')) == 2 and len(q('SELECT 1 UNION SELECT 1')) == 1
    assert q('SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id') == [(1, 2)]
    assert q('SELECT SUM(score) OVER (PARTITION BY team) FROM orders') == [(14,), (14,)]
    assert q('SELECT 3 WHERE 3 NOT IN (SELECT 1 UNION SELECT NULL)') == []
    q('BEGIN'); q('DELETE FROM orders'); q('ROLLBACK'); assert q('SELECT COUNT(*) FROM orders') == [(2,)]
    for bad in ("INSERT INTO c VALUES(1,'dup')", "INSERT INTO orders VALUES(3,99,'x',1)"):
        try: q(bad); raise SystemExit('should have failed: ' + bad)
        except sqlite3.IntegrityError: pass
    assert q('SELECT COUNT(*) FROM c WHERE n = ?', "a' OR 1=1 --") == [(0,)]
    assert q('SELECT score, ROW_NUMBER() OVER (PARTITION BY team ORDER BY score DESC) FROM orders') == [(9, 1), (5, 2)]

python_cards(); sql_cards(); print('Python and SQL card claims hold')
