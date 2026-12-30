// Given a set of coin denominations and a total amount of money, determine the minimum number of coins needed to make that amount. If it's not possible to make the amount with the given coins, return -1.

// Example:
// Input:
// Coins: [1, 2, 5]
// Amount: 11
// Output:
// 3 (because 11 = 5 + 5 + 1)

function findMinCoins(coisArr, amount) {
  let dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= dp.length; i++) {
    coisArr.forEach((item) => {
      if (i >= item) {
        dp[i] = Math.min(dp[i], dp[i - item] + 1);
      }
    });
  }
}

// You are climbing a staircase. It takes n steps to reach the top.
// Each time you can either climb 1 or 2 steps.
// In how many distinct ways can you climb to the top?
//
// Example:
// Input: n = 4
// Output: 5
// Explanation: There are 5 ways to climb to the top:
// 1 step + 1 step + 1 step + 1 step
// 1 step + 1 step + 2 steps
// 1 step + 2 steps + 1 step
// 2 steps + 1 step + 1 step
// 2 steps + 2 steps

function distinctStep(steps) {
  let dp = new Array(steps + 1).fill(0);
  dp[0] = 1;
  dp[1] = 1;
  for (let i = 2; i <= steps; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[steps];
}

// Given an integer array nums,
// return the length of the longest strictly increasing subsequence.
//
// Example:
// Input: nums = [10, 9, 2, 5, 3, 7, 101, 18]
// Output: 4
// Explanation: The longest increasing subsequence is [2, 3, 7, 101], so its length is 4.

function lengthOfLIS(nums) {
  if (nums.length === 0) return 0;

  // Initialize the dp array with 1s
  let dp = new Array(nums.length).fill(1);

  // Fill the dp array
  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[i] > nums[j]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
  }

  // The length of the longest increasing subsequence
  return Math.max(...dp);
}

// Example usage
// const nums = [3, 4, 5, 1, 2, 8];
// console.log(lengthOfLIS(nums));  // Correct Output: 4

// You are given a 2D grid grid of size n x m, where each cell contains a positive integer. Your task is to find the maximum path sum from the top-left corner (cell (0,0)) to the bottom-right corner (cell (n-1,m-1)).

// You can only move to the right or down from any given cell.

// Example:
// plaintext
// Copy code
// Input:
// grid = [
//     [5, 3, 2, 1],
//     [1, 7, 1, 2],
//     [4, 6, 5, 3],
//     [2, 3, 2, 6]
// ]

// Explanation:
// The path with the maximum sum is 5 → 3 → 7 → 6 → 5 → 3 → 6, and the sum is 28.

function findMaxPathSumDP(arr, n, m) {
  let dp = Array.from({ length: n }, () => Array(m).fill(0));

  dp[0][0] = arr[0][0];

  // Fill the first row
  for (let j = 1; j < m; j++) {
    dp[0][j] = dp[0][j - 1] + arr[0][j];
  }

  // Fill the first column
  for (let i = 1; i < n; i++) {
    dp[i][0] = dp[i - 1][0] + arr[i][0];
  }

  // Fill the rest of the dp array
  for (let i = 1; i < n; i++) {
    for (let j = 1; j < m; j++) {
      dp[i][j] = arr[i][j] + Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }

  return dp;
}

// There is a robot on an m x n grid. The robot is initially located at the top-left corner (i.e., grid[0][0]). The robot tries to move to the bottom-right corner (i.e., grid[m - 1][n - 1]). The robot can only move either down or right at any point in time.

// Given the two integers m and n, return the number of possible unique paths that the robot can take to reach the bottom-right corner.

// The test cases are generated so that the answer will be less than or equal to 2 * 109.
function uniquePaths(m, n) {
  let dp = Array.from({ length: m }, () => Array(n).fill(0));
  for (let i = 0; i < m; i++) {
    dp[i][0] = 1;
  }
  for (let j = 0; j < n; j++) {
    dp[0][j] = 1;
  }
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
    }
  }
  return dp[m - 1][n - 1];
}

// console.log(uniquePaths(3, 2));
// You are given an m x n integer matrix points (0-indexed). Starting with 0 points, you want to maximize the number of points you can get from the matrix.

// To gain points, you must pick one cell in each row. Picking the cell at coordinates (r, c) will add points[r][c] to your score.

// However, you will lose points if you pick a cell too far from the cell that you picked in the previous row. For every two adjacent rows r and r + 1 (where 0 <= r < m - 1), picking cells at coordinates (r, c1) and (r + 1, c2) will subtract abs(c1 - c2) from your score.

// Return the maximum number of points you can achieve.

function maxPoints(points) {
  let dp = Array.from({ length: points.length }, () =>
    Array(points[0].length).fill(0),
  );
  for (let i = 0; i < points[0].length; i++) {
    dp[0][i] = points[0][i];
  }
  for (let i = 1; i < points.length; i++) {
    for (let j = 0; j < points[0].length; j++) {
      // Calculate the maximum value for dp[i][j]
      let dpPrevValue = -Infinity;
      for (let k = 0; k < points[0].length; k++) {
        dpPrevValue = Math.max(dpPrevValue, dp[i - 1][k] - Math.abs(j - k));
      }
      dp[i][j] = points[i][j] + dpPrevValue;
    }
  }
  return Math.max(...dp[points.length - 1]);
}

// console.log(
//   maxPoints([
//     [5, 2, 1, 2],
//     [2, 1, 5, 2],
//     [5, 5, 5, 0],
//   ])
// );

// There is only one character 'A' on the screen of a notepad. You can perform one of two operations on this notepad for each step:

// Copy All: You can copy all the characters present on the screen (a partial copy is not allowed).
// Paste: You can paste the characters which are copied last time.
// Given an integer n, return the minimum number of operations to get the character 'A' exactly n times on the screen.
function minSteps(n) {
  let dp = Array(n + 1).fill(0); // Initialize dp array

  for (let i = 2; i <= n; i++) {
    dp[i] = i; // Start with the worst case where all steps are paste operations
    for (let j = Math.floor(i / 2); j > 1; j--) {
      if (i % j === 0) {
        // If j is a divisor of i
        dp[i] = dp[j] + i / j; // Update dp[i] with the minimum number of operations
        break; // Exit the loop as we found the largest divisor
      }
    }
  }

  return dp[n];
}

// Given an integer numRows, return the first numRows of Pascal's triangle.

// In Pascal's triangle, each number is the sum of the two numbers directly above it as shown:

// Example 1:

// Input: numRows = 5
// Output: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]
// Example 2:

// Input: numRows = 1
// Output: [[1]]
function generate(numRows) {
  const dp = [];

  for (let i = 0; i < numRows; i++) {
    const row = new Array(i + 1).fill(1);

    for (let j = 1; j < i; j++) {
      row[j] = dp[i - 1][j - 1] + dp[i - 1][j];
    }

    dp.push(row);
  }

  return dp;
}

// There is a strange printer with the following two special properties:

// The printer can only print a sequence of the same character each time.
// At each turn, the printer can print new characters starting from and ending at any place and will cover the original existing characters.
// Given a string s, return the minimum number of turns the printer needed to print it.

// Example 1:

// Input: s = "aaabbb"
// Output: 2
// Explanation: Print "aaa" first and then print "bbb".
// Example 2:

// Input: s = "aba"
// Output: 2
// Explanation: Print "aaa" first and then print "b" from the second place of the string, which will cover the existing character 'a'.
var strangePrinter = function (s) {
  const n = s.length;

  const dp = Array.from({ length: n }, () => Array(n).fill(0));

  // A single character needs one turn
  for (let i = 0; i < n; i++) {
    dp[i][i] = 1;
  }

  // length = size of the substring
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;

      // Print s[j] separately
      dp[i][j] = dp[i][j - 1] + 1;

      // Try combining s[j] with an earlier
      // occurrence of the same character
      for (let k = i; k < j; k++) {
        if (s[k] === s[j]) {
          const middle = k + 1 <= j - 1 ? dp[k + 1][j - 1] : 0;

          dp[i][j] = Math.min(dp[i][j], dp[i][k] + middle);
        }
      }
    }
  }

  return dp[0][n - 1];
};

// There are n soldiers standing in a line. Each soldier is assigned a unique rating value.

// You have to form a team of 3 soldiers amongst them under the following rules:

// Choose 3 soldiers with index (i, j, k) with rating (rating[i], rating[j], rating[k]).
// A team is valid if: (rating[i] < rating[j] < rating[k]) or (rating[i] > rating[j] > rating[k]) where (0 <= i < j < k < n).
// Return the number of teams you can form given the conditions. (soldiers can be part of multiple teams).Example 1:

// Input: rating = [2,5,3,4,1]
// Output: 3
// Explanation: We can form three teams given the conditions. (2,3,4), (5,4,1), (5,3,1).
// Example 2:

// Input: rating = [2,1,3]
// Output: 0
// Explanation: We can't form any team given the conditions.
// Example 3:

// Input: rating = [1,2,3,4]
// Output: 4
function numTeams(rating) {
  const n = rating.length;

  // inc[i] = number of increasing pairs ending at i
  // dec[i] = number of decreasing pairs ending at i
  const inc = new Array(n).fill(0);
  const dec = new Array(n).fill(0);

  let teams = 0;

  for (let j = 0; j < n; j++) {
    for (let i = 0; i < j; i++) {
      if (rating[i] < rating[j]) {
        // Increasing pair (i, j)
        inc[j]++;

        // Extend every increasing pair ending at i
        // into an increasing triplet (k, i, j).
        teams += inc[i];
      } else if (rating[i] > rating[j]) {
        // Decreasing pair (i, j)
        dec[j]++;

        // Extend every decreasing pair ending at i
        // into a decreasing triplet (k, i, j).
        teams += dec[i];
      }
    }
  }

  return teams;
}

// Alice and Bob take turns playing a game, with Alice starting first.

// Initially, there is a number n on the chalkboard. On each player's turn, that player makes a move consisting of:

// Choosing any integer x with 0 < x < n and n % x == 0.
// Replacing the number n on the chalkboard with n - x.
// Also, if a player cannot make a move, they lose the game.

// Return true if and only if Alice wins the game, assuming both players play optimally.

// Example 1:

// Input: n = 2
// Output: true
// Explanation: Alice chooses 1, and Bob has no more moves.
// Example 2:

// Input: n = 3
// Output: false
// Explanation: Alice chooses 1, Bob chooses 1, and Alice has no more moves.
var divisorGame = function (n) {
  const dp = Array(n + 1).fill(false);

  dp[1] = false;

  for (let i = 2; i <= n; i++) {
    for (let x = 1; x < i; x++) {
      if (i % x === 0 && dp[i - x] === false) {
        dp[i] = true;
        break;
      }
    }
  }

  return dp[n];
};

// You are given an integer array cost where cost[i] is the cost of ith step on a staircase.

// Once you pay the cost, you can either climb one or two steps.

// You can either start from the step with index 0, or the step with index 1.

// Return the minimum cost to reach the top of the staircase, which is the position just past the last step (index cost.length).

function minCostClimbingStairs(cost) {
  const n = cost.length;
  const dp = new Array(n + 1).fill(0);

  for (let i = 2; i <= n; i++) {
    dp[i] = Math.min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]);
  }

  return dp[n];
}
