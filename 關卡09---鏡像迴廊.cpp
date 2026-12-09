/*鏡像迴廊 (The Mirror Hall)
勇者來到了一條充滿魔鏡的長廊。
魔鏡只會讓 「迴文 (Palindrome)」 通過。
所謂迴文，就是 「正著讀、反著讀都一樣」 的單字。
*/

/*
#include <iostream>
#include <string>
#include <iomanip>
#include <conio.h>

using namespace std;

int main()
{
	char word[100]{};
	int temp = 0; //計數





	

	while (1)
	{
		cout << "請輸入迴文:"; // 正著反著讀都一樣
		cin >> word;
		cout << endl;

		while (word[temp] != '\0') temp++;

		//檢查工具
		int left = 0;
		int right = temp - 1;;
		int real = 1; //確認

			while (left < right)
			{
				if (word[left] != word[right])
				{
					real = 0;
					break;
				}
				left++;
				right--;
			}

		if (real == 1)
		{
			cout <<"確認為迴文,通關!!" << endl;
			break;
		}
		else cout << "確認不為迴文,請重新輸入" << endl << endl;

	}


	return 0;
}
*/