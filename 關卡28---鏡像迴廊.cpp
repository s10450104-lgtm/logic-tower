//前線的礦工不小心把一批極度敏感的「序列魔石」裝反了！
//原本應該是從小到大排列的能量，現在變成了從大到小。
//如果直接送進主城，會引發嚴重的魔力對流爆炸。
//你的任務是：用「空間鏡像法陣」，把一整台礦車裡面的魔石順序，徹徹底底地頭尾對調！
#include <iostream>

using namespace std;
/*
void reverseStone(int twoPoints[],int n)
{
	int left = 0, right = n - 1;
	

	while (left < right)
	{
		int temp = twoPoints[left];
		twoPoints[left] = twoPoints[right];
		twoPoints[right] = temp;

		left++, right--;
	}
	return;
}

int main()
{
	int Stone[100], n = 0;

	cin >> n;
	for (int x = 0; x < n; x++) cin >> Stone[x];

	reverseStone(Stone,n);
	
	for (int x = 0; x < n; x++) cout << Stone[x] << " ";

	return 0;
}
*/