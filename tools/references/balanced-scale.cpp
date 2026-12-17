#include <iostream>

using namespace std;

int main()
{
	unsigned long long n;

	while (cin >> n)
	{
		bool found = false;

		for (unsigned long long b = 1; b * b <= 2ULL * n; ++b)
		{
			if (n % b != 0) continue;

			unsigned long long a = n / b;

			// a <= b 且 a / b >= 0.5  -->  b*b >= n 且 b*b <= 2n
			if (a <= b && 2 * a >= b)
			{
				found = true;
				break;
			}
		}

		cout << (found ? "Yes" : "No") << endl;
	}

	return 0;
}
