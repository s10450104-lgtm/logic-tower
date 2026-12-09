/*【命運的骰子】 (The Dice of Fate)
讓你的攻擊力不再是「輸入」的，而是由「命運」決定的。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>
#include <cstdlib> // 隨機數圖書館
#include <ctime>   // 時間圖書館

using namespace std;

int main()
{
	srand(time(0));
	double boss = 1000.0;
	int round = 0;
	double attack = 0.0;
	

	while (boss > 0)
	{
		cout << "揮劍!" << endl;
		attack = rand() % 41 + 10;
		

		boss -= attack;

		cout << "第" << round << "回合" << endl;
		cout << "造成" << attack << "傷害" << endl;
		cout << "魔王剩" << boss << "血" << endl;
		round++;

	}
	cout << "討伐成功!用了" << round << "回合" << endl;





	return 0;
}
*/