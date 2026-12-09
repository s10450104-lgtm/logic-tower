/*迴旋蛇紋 (The Spiral Pattern)
敵人釋放了干擾波！原本規律的封印現在必須呈現「蛇行」狀。
這考驗你對 if 判斷式中「奇偶數列」與「方向變換」的結合。
讓使用者輸入一個邊長 n，印出一個數字蛇紋（數字是連續的，但每一行前進的方向不同）。
*/

/*
#include <iostream>
#include <string>
#include <cmath>
#include <iomanip>

using namespace std;

int main()
{
	int n = 0;
	cout << "請輸入邊長:(大於0)";
	cin >> n;
	
	for (int y = 0; y < n; y++)
	{
		if (y % 2 == 0)
		{
			for (int x = 0; x < n; x++)
			{
				cout << setw(3);
				cout << y * n + x + 1;
			}
		}
		else
		{
			for (int x = n - 1; x >= 0; x--)
			{
				cout << setw(3);
				cout << y * n + x + 1;
			}
		}
		
		cout << endl;
	}





	return 0;
}
*/