/*虛空之核 (The Hollow Core)
這一關是第 16 層（實心水晶）的變體，我們要運用「精準打擊」的技巧，把水晶內部的雜質掏空，只留下最純粹的邊界。
*/

/*
#include  <iostream>

using namespace std;

int main()
{
	int n = 0;
	int center = 0;
	cout << "請輸入範圍:";
	cin >> n;
	center = n / 2;

	for (int y = 0; y < n; y++)
	{
		if (y <= center)
		{
			int limit = 2 * y + 1;
			for (int x = 0; x < center - y; x++) cout << " ";
			for (int x = 0; x < limit; x++)
			{
				if (x == 0 || x == limit - 1) cout << "*";
				else cout << " ";
			}
		}
		else if (y > center)
		{
			int limit = (n - 1 - y) * 2 + 1;
			for (int x = 0; x < y - center; x++) cout << " ";
			for (int x = 0; x < limit; x++)
			{
				if (x == 0 || x == limit - 1) cout << "*";
				else cout << " ";
			}
		}
		
		
		cout << endl;
	}



	return 0;
}
*/