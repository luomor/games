(function(root, factory) {
    var api = factory()
    if (typeof module === 'object' && module.exports) module.exports = api
    root.WeichiAI = api
})(typeof self !== 'undefined' ? self : globalThis, function() {
    var DIRECTIONS = [[0, -1], [1, 0], [0, 1], [-1, 0]]

    function inside(size, x, y) {
        return x >= 0 && x < size && y >= 0 && y < size
    }

    function neighbors(size, x, y) {
        var result = []
        for (var i = 0; i < DIRECTIONS.length; i++) {
            var nx = x + DIRECTIONS[i][0]
            var ny = y + DIRECTIONS[i][1]
            if (inside(size, nx, ny)) result.push([nx, ny])
        }
        return result
    }

    function getGroup(board, size, startX, startY) {
        var color = board[startX][startY]
        var stones = []
        var liberties = new Set()
        if (!color) return { color: 0, stones: stones, liberties: liberties }

        var stack = [[startX, startY]]
        var visited = new Set([startX * size + startY])
        while (stack.length) {
            var point = stack.pop()
            var x = point[0]
            var y = point[1]
            stones.push(point)
            var adjacent = neighbors(size, x, y)
            for (var i = 0; i < adjacent.length; i++) {
                var nx = adjacent[i][0]
                var ny = adjacent[i][1]
                var value = board[nx][ny]
                var key = nx * size + ny
                if (!value) {
                    liberties.add(key)
                } else if (value === color && !visited.has(key)) {
                    visited.add(key)
                    stack.push([nx, ny])
                }
            }
        }
        return { color: color, stones: stones, liberties: liberties }
    }

    function cloneBoard(board) {
        return board.map(function(column) { return column.slice() })
    }

    function simulate(board, size, x, y, color) {
        if (!inside(size, x, y) || board[x][y]) return null
        var next = cloneBoard(board)
        next[x][y] = color
        var opponent = color === 1 ? 2 : 1
        var captured = 0
        var checked = new Set()
        var adjacent = neighbors(size, x, y)

        for (var i = 0; i < adjacent.length; i++) {
            var nx = adjacent[i][0]
            var ny = adjacent[i][1]
            var key = nx * size + ny
            if (next[nx][ny] !== opponent || checked.has(key)) continue
            var group = getGroup(next, size, nx, ny)
            group.stones.forEach(function(stone) { checked.add(stone[0] * size + stone[1]) })
            if (!group.liberties.size) {
                group.stones.forEach(function(stone) {
                    next[stone[0]][stone[1]] = 0
                    captured++
                })
            }
        }

        var ownGroup = getGroup(next, size, x, y)
        if (!ownGroup.liberties.size) return null
        return { board: next, captured: captured, group: ownGroup }
    }

    function getTerritory(board, size) {
        var owners = Array.from({ length: size }, function() { return Array(size).fill(0) })
        var regionSizes = Array.from({ length: size }, function() { return Array(size).fill(0) })
        var visited = new Set()

        for (var x = 0; x < size; x++) {
            for (var y = 0; y < size; y++) {
                var startKey = x * size + y
                if (board[x][y] || visited.has(startKey)) continue
                var stack = [[x, y]]
                var region = []
                var borderingColors = new Set()
                visited.add(startKey)

                while (stack.length) {
                    var point = stack.pop()
                    var px = point[0]
                    var py = point[1]
                    region.push(point)
                    var adjacent = neighbors(size, px, py)
                    for (var i = 0; i < adjacent.length; i++) {
                        var nx = adjacent[i][0]
                        var ny = adjacent[i][1]
                        var value = board[nx][ny]
                        var key = nx * size + ny
                        if (value) {
                            borderingColors.add(value)
                        } else if (!visited.has(key)) {
                            visited.add(key)
                            stack.push([nx, ny])
                        }
                    }
                }

                var owner = borderingColors.size === 1 ? Array.from(borderingColors)[0] : 0
                region.forEach(function(point) {
                    owners[point[0]][point[1]] = owner
                    regionSizes[point[0]][point[1]] = region.length
                })
            }
        }
        return { owners: owners, regionSizes: regionSizes }
    }

    function score(board, size, komi) {
        var territory = getTerritory(board, size)
        var black = 0
        var white = Number(komi) || 0
        for (var x = 0; x < size; x++) {
            for (var y = 0; y < size; y++) {
                if (board[x][y] === 1 || territory.owners[x][y] === 1) black++
                if (board[x][y] === 2 || territory.owners[x][y] === 2) white++
            }
        }
        return black - white
    }

    function getStarPoints(size) {
        if (size === 5) return [2]
        if (size <= 9) return [2, size - 3]
        return [3, Math.floor(size / 2), size - 4]
    }

    function positionalScore(board, size, x, y, color, moveCount) {
        var value = 0
        var edgeDistance = Math.min(x, y, size - 1 - x, size - 1 - y)
        var preferredDistance = size >= 13 ? 3 : size >= 7 ? 2 : 1
        var center = (size - 1) / 2
        var centerDistance = Math.abs(x - center) + Math.abs(y - center)
        var stars = getStarPoints(size)

        value -= Math.abs(edgeDistance - preferredDistance) * 2
        value += Math.max(0, size / 2 - centerDistance) * 0.6
        if (edgeDistance === 0) value -= 18
        if (edgeDistance === 1 && size >= 9) value -= 5

        if (moveCount < Math.max(10, size)) {
            if (stars.indexOf(x) !== -1 && stars.indexOf(y) !== -1) value += 28
            if (x === center && y === center) value += size <= 9 ? 22 : 10
            var existingStones = 0
            for (var px = 0; px < size; px++) {
                for (var py = 0; py < size; py++) {
                    if (!board[px][py]) continue
                    existingStones++
                    var distance = Math.abs(px - x) + Math.abs(py - y)
                    if (distance > 0 && distance <= 4) value += (5 - distance) * 1.5
                }
            }
            if (existingStones && moveCount < 6 && centerDistance > size * 0.8) value -= 8
        }

        var adjacent = neighbors(size, x, y)
        var friendly = 0
        var opponent = 0
        adjacent.forEach(function(point) {
            if (board[point[0]][point[1]] === color) friendly++
            else if (board[point[0]][point[1]]) opponent++
        })
        value += friendly * 4 + opponent * 2
        return value
    }

    function evaluateMove(board, size, x, y, color, territory, moveCount) {
        var result = simulate(board, size, x, y, color)
        if (!result) return null

        var value = positionalScore(board, size, x, y, color, moveCount)
        var adjacent = neighbors(size, x, y)
        var checkedAllies = new Set()
        var checkedOpponents = new Set()
        var opponent = color === 1 ? 2 : 1
        var rescue = 0
        var atari = 0

        adjacent.forEach(function(point) {
            var px = point[0]
            var py = point[1]
            var key = px * size + py
            if (board[px][py] === color && !checkedAllies.has(key)) {
                var ally = getGroup(board, size, px, py)
                ally.stones.forEach(function(stone) { checkedAllies.add(stone[0] * size + stone[1]) })
                if (ally.liberties.size === 1) rescue += ally.stones.length
            }
            if (board[px][py] === opponent && !checkedOpponents.has(key)) {
                var enemy = getGroup(board, size, px, py)
                enemy.stones.forEach(function(stone) { checkedOpponents.add(stone[0] * size + stone[1]) })
                if (enemy.liberties.size === 2) {
                    var remaining = getGroup(result.board, size, px, py)
                    if (remaining.color === opponent && remaining.liberties.size === 1) atari += enemy.stones.length
                }
            }
        })

        value += result.captured * 95
        value += rescue * 34
        value += Math.min(atari, 4) * 18
        value += Math.min(result.group.liberties.size, 5) * 3
        if (result.group.liberties.size === 1 && !result.captured) value -= 58
        if (result.group.liberties.size === 2) value += 5

        var owner = territory.owners[x][y]
        if (owner === color) value -= moveCount > size * 2 ? 32 : 10
        if (owner === opponent) value += 10
        return { x: x, y: y, value: value, result: result }
    }

    function chooseMove(board, color, options) {
        options = options || {}
        var size = options.size || board.length
        var history = options.history || []
        var isLegal = options.isLegal || function(x, y) {
            return Boolean(simulate(board, size, x, y, color))
        }
        var level = Number(options.level)
        if (!level) level = 2
        var moveCount = history.length
        var territory = getTerritory(board, size)
        var candidates = []
        var occupied = 0

        for (var x = 0; x < size; x++) {
            for (var y = 0; y < size; y++) {
                if (board[x][y]) {
                    occupied++
                    continue
                }
                if (!isLegal(x, y)) continue
                var move = evaluateMove(board, size, x, y, color, territory, moveCount)
                if (move) candidates.push(move)
            }
        }

        if (!candidates.length) return 'tt'
        var occupancy = occupied / (size * size)
        if (moveCount > size * size * 1.45) return 'tt'

        var randomness = [26, 22, 14, 7, 3, 1][Math.min(5, Math.max(0, level))]
        candidates.forEach(function(move) {
            move.value += (Math.random() - 0.5) * randomness
        })
        candidates.sort(function(a, b) { return b.value - a.value })
        var best = candidates[0]

        if (occupancy > 0.6 && best.value < 5) return 'tt'
        if (history[history.length - 1] === 'tt' && occupancy > 0.48 && best.value < 20) return 'tt'
        return String.fromCharCode(97 + best.x) + String.fromCharCode(97 + best.y)
    }

    return {
        chooseMove: chooseMove,
        score: score,
        simulate: simulate,
        getGroup: getGroup,
        getTerritory: getTerritory
    }
})
