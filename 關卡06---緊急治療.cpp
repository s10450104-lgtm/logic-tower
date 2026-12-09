/*緊急治療 (物品使用)
【目標：練習 搜尋特定數值 (Search) 與 刪除資料 (Delete)】
你在戰鬥中受傷了，血量剩下 30 (上限 100)。
背包裡亂七八糟裝著：{0, 5, 1, 9, 1} (其中 1 是藥水)。
請寫一個程式，自動幫我找到背包裡的第一瓶藥水，把它喝掉！
*/

/*
#include <iostream>
#include <string>

using namespace std;

int main()
{ 
	int hp = 30;
	int m_hp = 100;
	int bag[5] = { 0,5,1,9,1 }; // 1 = 藥水,0 = 沒東西,5 = 素材,9 = 劍
	
	for (int i = 0; i < 5; i++)
	{
		if (bag[i] == 1)
		{
			char use;
			cout << "找到了藥水了請問是否使用?(y/n)" << endl;
			cin >> use;
			cout << "--------------------------------" << endl;

			if (use == 'y' or use == 'Y')
			{
				bag[i] = 0;
				cout << "已使用藥水" << endl;
				hp = m_hp;
				break;
			}
			else
			{
				cout << "已取消使用" << endl;
				break;
			}
		}
	}
	cout << "--------------------------------" << endl;
	cout << "目前生命值為:" << hp << "/" << m_hp << endl;
	cout << "--------------------------------" << endl;

	for (int i = 0; i < 5; i++)
	{
		if (bag[i] == 1) cout << "藥水" << endl;
		if (bag[i] == 5) cout << "素材" << endl;
		if (bag[i] == 9) cout << "劍" << endl;
		if (bag[i] == 0) cout << "無" << endl;
	}

	return 0;
}
*/