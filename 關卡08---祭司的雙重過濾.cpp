/*神殿祭司正在回收聖石，他只接受符合以下 「雙重咒語」 條件的石頭：
魔力值 (純度) 必須在 70 (含) 以上。
屬性代碼 必須是 偶數。
*/

/*
#include <iostream>

using namespace std;

int main()
{
	int score[5]{};
	int qualified = 0; // 合格的
	int rejected = 0;  // 不合格的

	//合格條件有兩個:
	//1.魔力值的純度須在70(含)上
	//2.屬性代碼需是偶數

	for (int i = 0; i < 5; i++)
	{
		cout << "請輸入試煉石的數值:";
		cin >> score[i];
	}

	for (int i = 0; i < 5; i++)
	{
		int num = score[i];
		if (num >= 70 && num % 2 == 0) qualified++;
		else rejected++;
	}

	cout << "Qualified:" << qualified << endl;
	cout << "Rejected:" << rejected << endl;

	
	return 0;
}
*/