#include <iostream>

using namespace std;

/*
const int MOD = 1000000007;

long long dp[10001];

void buildCatalan()
{
	dp[0] = 1;
	dp[1] = 1;

	for (int x = 2; x <= 10000; x++)
	{
		dp[x] = 0;
		for (int y = 0; y < x; y++)
		{
			long long combination = (dp[y] * dp[x - 1 - y]) % MOD;
			dp[x] = (dp[x] + combination) % MOD;
		}
	}
}

int main()
{
	ios_base::sync_with_stdio(false);
	cin.tie(NULL);

	buildCatalan();

	int n = 0;

	while (cin >> n)
	{
		cout << dp[n] << "\n";
	}
	return 0;
}
*/