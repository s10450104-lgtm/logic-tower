/*皇家騎士團的木頭人
【目標：練習 累積數值(+=) 與 門檻判定(if)】
你想加入皇家騎士團，教官指著一個木頭人說：「去打它！打到你升上 LV.5 為止！」 每次攻擊木頭人，你都會獲得經驗值。
*/

/*
#include <iostream>
#include <string>

using namespace std;

int main()
{
	int lv = 1;
	double xp = 0.0;
	double max_xp = 100.0;

	while (lv < 5)
	{
		if (xp < max_xp)
		{
			cout << "你成功揮劍擊殺怪物,獲得40點經驗值\n";
			xp = xp + 40;
		}
		if (xp - max_xp >= 0)
		{
			xp = xp - max_xp;
			max_xp = max_xp + 100;
			lv++;
			cout << "升級了!!現在是" << lv << "等" << endl;
			cout << "經驗值為:" << xp << endl;
		}
	}
	return 0;
}
*/

