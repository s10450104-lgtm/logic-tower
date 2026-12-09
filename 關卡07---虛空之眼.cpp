/*虛空之眼 (The Void Eye)
你已經封印了魔物（十字封印），現在需要一顆「魔力水晶」來維持結界的運作。
水晶必須是完美的 菱形 (Diamond) 結構，且不僅要對稱，還必須是空心的，才能容納魔力。
你的目標： 讓使用者輸入一個奇數 n，畫出一個空心的菱形。
*/

/*
#include <iostream>
#include <string>
#include <cmath>

using namespace std;


int main()
{
	int star = 0; //魔法水晶
	int sum = 0;

	cout << "請輸入水晶大小:(奇數,不能低於3)";
	cin >> star;
	cout << "=================================" << endl;
	sum = (star - 1) / 2;

	//======================= 硬解 =======================
	/*
	for (int y = 0; y < star; y++)
	{
		if (star < 3 || star % 2 == 0)
		{
			cout << "哥們,看不懂字嗎?";
			break;
		}
		for (int x = 0; x < star; x++)
		{
			if ((x - sum) + (y - sum) == sum || (x - sum) + (y - sum) == -sum) cout << "#";
			else if ((x - sum) - (y - sum) == sum || (x - sum) - (y - sum) == -sum) cout << "#";
			else cout << " ";
		}
		cout << endl;
	}
	
	//======================= 硬解 =======================

	//======================= abs() =======================
	for (int y = 0; y < star; y++)
	{
		if (star < 3 || star % 2 == 0)
		{
			cout << "哥們,看不懂字嗎?";
			break;
		}
		for (int x = 0; x < star; x++)
		{
			if (abs(x - sum) + abs(y - sum) == sum) cout << "#";
			else cout << " ";
		}
		cout << endl;
	}
	//======================= abs() =======================
	return 0;
}
*/