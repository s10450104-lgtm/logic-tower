/*哥布林路邊攤
【目標：練習 while 迴圈 與 資源增減 (+=, -=)】
你在路邊遇到一隻哥布林在賣蘋果。 你有 100 元，蘋果一顆 30 元。 你要一直買，直到你的錢不夠為止。
*/

/*
#include <iostream>
#include <string>

using namespace std;

int main()
{
	int money = 100;// 我有多少錢
	int apple = 30;//蘋果價錢
	int num = 0; //蘋果數量

	cout << "我有" << money << "元" << endl;
	while (money > 0)
	{
		if (money > apple)
		{	
			for (int i = 0; i < money / apple; i++)
			{
				money -= apple;
				num++;
				cout << "買了" << num << "顆蘋果" << endl;
			}
		}
		else
		{
			cout << "沒錢了,不買了" << endl;
			break;
		}
	}
	cout << "剩" << money << "元" << "買了" << num << "顆蘋果" << endl;

}
*/