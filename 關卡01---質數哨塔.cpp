/*質數哨塔 (The Prime Sentinel)
你來到了塔的動力核心。
這裡的能量源必須使用 「質數 (Prime Number)」 的水晶才能驅動。
如果放入了「合數 (Composite Number)」，動力爐會爆炸。
寫一個程式，讓使用者輸入一個整數 n，然後判斷它是 「質數」 還是 「合數」。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	int n;

	while(1)
	{
		cout << "請輸入一個整數:";
		cin >> n;
		cout << endl;


		if (n > 2)
		{
			for (int i = 2; i < n; i++)
			{
				if (n % i == 0)
				{
					cout << "不是質數!" << endl;
					return 0;
				}
			}
			cout << "是質數!" << endl;
			break;
		}
		else if (n == 1)
		{
			cout << "不是質數!請重新輸入" << endl;
		}
		else
		{
			cout << "是質數!" << endl;
			break;
		}
	}
	

	return 0;
}
*/