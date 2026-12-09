/*結界術 (The Hollow Barrier)
你成功學會了攻擊（數字階梯）與倒數（崩塌之塔），現在要學會「困住敵人」。
你需要施展一個「方型結界」，但是為了節省魔力，這個結界只有邊框是實體的，中間必須是空的。
你的目標： 讓使用者輸入一個邊長 n，用 # 符號畫出一個空心的正方形。
*/

/*
#include <iostream>
#include <string>

using namespace std;

int main()
{
	int side = 0;

	cout << "請輸入結界大小:" << endl;
	cin >> side;
	cout << "=========================" << endl;

	for (int y = 0; y < side; y++)
	{
		for (int x = 0; x < side; x++)
		{
			if (y == 0 || y == side - 1) cout << "#";
			else if (x == side - 1 || x % side == 0) cout << "#";
			else cout << " ";
		}
		cout << endl;
	}




	return 0;
}
*/