---
title: 二维复矩阵对角化
description: 用泡利展开求二维复矩阵的本征值和左右本征矢，判断能否对角化，并用布洛赫球表示本征方向。
date: '2026-12-01'
---

给定一个 $2\times2$ 复矩阵 $A$，对角化就是寻找一个可逆矩阵 $S$，使得 $S^{-1}AS$ 成为对角矩阵。$S$ 的两列是 $A$ 的线性独立的右本征矢。泡利展开提供了一套直接从矩阵元素求本征值和本征矢的方法。

以下固定基底 $\{|0\rangle,|1\rangle\}$。$M^{\mathsf T}$ 表示转置，$M^\dagger=(M^*)^{\mathsf T}$ 表示共轭转置，$I$ 表示 $2\times2$ 单位矩阵。

## 1. 任意 $2\times2$ 复矩阵的泡利展开

三个泡利矩阵与单位矩阵是

$$
\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad
\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\qquad
\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
\sigma_0=I.
$$

这四个矩阵构成所有 $2\times2$ 复矩阵的一个复线性基。矩阵空间里的“正交”由迹内积给出，即 $\langle X,Y\rangle=\operatorname{Tr}(X^\dagger Y)$。因为 $\operatorname{Tr}(\sigma_\mu^\dagger\sigma_\nu)=2\delta_{\mu\nu}$，任意矩阵 $A$ 都有唯一展开

$$
\boxed{A=a_0I+a_x\sigma_x+a_y\sigma_y+a_z\sigma_z,\qquad
a_\mu=\frac12\operatorname{Tr}(\sigma_\mu A).}
$$

若写成 $A=\begin{pmatrix}m_{00}&m_{01}\\m_{10}&m_{11}\end{pmatrix}$，逐项比较得到

$$
\begin{aligned}
a_0&=\frac{m_{00}+m_{11}}2, & a_z&=\frac{m_{00}-m_{11}}2,\\
a_x&=\frac{m_{01}+m_{10}}2, & a_y&=\frac{m_{10}-m_{01}}{2i}.
\end{aligned}
$$

反过来，矩阵写作

$$
A=
\begin{pmatrix}
a_0+a_z & a_x-i a_y\\
a_x+i a_y & a_0-a_z
\end{pmatrix}.
$$

从两模耦合的角度看，$a_0$ 是两个对角元的平均值，$2a_z$ 是它们的差，两个非对角元描述相反方向的耦合。

**矩阵元素和展开系数要分开看。** 四个基矩阵都是厄米矩阵，所以 $A$ 厄米当且仅当四个 $a_\mu$ 都是实数。此时上三角元 $m_{01}=a_x-i a_y$ 仍可为复数，下三角元是它的复共轭。比如 $m_{01}=1-i$、$m_{10}=1+i$ 时，$a_x=a_y=1$。一般复矩阵的 $m_{01},m_{10}$ 则彼此独立，对应的 $a_x,a_y$ 可以为复数。

## 2. 泡利系数怎样决定本征值和本征矢

### 2.1 用普通平方求本征值

记 $B=A-a_0I=\mathbf a\cdot\boldsymbol\sigma$，其中 $\mathbf a=(a_x,a_y,a_z)$。利用泡利矩阵的反对易关系

$$
\sigma_i\sigma_j+\sigma_j\sigma_i=2\delta_{ij}I,
$$

交叉项两两抵消，所以

$$
B^2=DI,\qquad D=a_x^2+a_y^2+a_z^2,\qquad
\det(tI-B)=t^2-D.
$$

由此得到

$$
\boxed{\lambda_\pm=a_0\pm s,\qquad s=\sqrt{a_x^2+a_y^2+a_z^2}.}
$$

即使 $a_i$ 是复数，$D$ 仍用普通平方。例如 $a_x=1$、$a_y=i$、$a_z=0$ 时，两项 $1$ 和 $-1$ 相消，$D=0$。对于 $D\ne0$，复平方根的两种选法只会互换 $\lambda_+$ 和 $\lambda_-$ 的标签。对于厄米矩阵，可以取非负根 $s=|\mathbf a|$。加上 $a_0I$ 只会平移所有本征值。

### 2.2 从系数直接求 $\alpha,\beta$

设 $\lambda=a_0+t$，其中 $t=\pm s$，并记 $b=a_x-i a_y$、$c=a_x+i a_y$。本征方程为

$$
\begin{pmatrix}a_z-t&b\\c&-a_z-t\end{pmatrix}
\begin{pmatrix}\alpha\\\beta\end{pmatrix}=0.
$$

两列候选向量中，任选一个**非零的**，再归一化。

$$
\boxed{
v^{(1)}=\begin{pmatrix}t+a_z\\c\end{pmatrix},
\qquad
v^{(2)}=\begin{pmatrix}b\\t-a_z\end{pmatrix},
\qquad
\begin{pmatrix}\alpha\\\beta\end{pmatrix}
=\frac{1}{\sqrt{|v_0|^2+|v_1|^2}}
  \begin{pmatrix}v_0\\v_1\end{pmatrix}.
}
$$

这两列正是 $B+tI$ 的列。由于 $(B-tI)(B+tI)=0$，它们满足本征方程。若两列都为零，则 $B=-tI$，由 $\operatorname{Tr}B=0$ 得到 $t=0$，这时 $A=a_0I$，任意非零向量都是本征矢。

如果只想确定本征方向，可直接求比值

$$
\frac{\beta}{\alpha}
=\frac{t-a_z}{b}\quad (b\ne0),
\qquad
\frac{\beta}{\alpha}
=\frac{c}{t+a_z}\quad (t+a_z\ne0).
$$

这些分式只在各自的分母非零时使用。例如 $A$ 已经是对角矩阵时，两个计算基矢就给出一组本征基。有了比值或归一化后的分量，即可用第 4 章的公式画出布洛赫球上的本征方向。

### 2.3 左本征矢的定义和计算

对同一个本征值 $\lambda$，右本征矢写成列，左本征矢写成行。本征方程分别为

$$
\boxed{
A|R\rangle=\lambda|R\rangle,
\qquad
\langle L|A=\lambda\langle L|.
}
$$

左本征方程中的本征值仍是 $\lambda$。把方程取共轭转置，才得到 $A^\dagger|L\rangle=\lambda^*|L\rangle$。所以也可以先求 $A^\dagger$ 对应 $\lambda^*$ 的右本征矢，再取共轭转置得到 $\langle L|$。

**直接从泡利系数计算。** 沿用上一节的 $t=\lambda-a_0$、$b=a_x-i a_y$、$c=a_x+i a_y$，从下列两行选一条非零的作为未归一化的左本征矢。

$$
\boxed{
\langle\widetilde L^{(1)}|=\begin{pmatrix}t+a_z&b\end{pmatrix},
\qquad
\langle\widetilde L^{(2)}|=\begin{pmatrix}c&t-a_z\end{pmatrix}.
}
$$

这两行来自 $B+tI$。由 $(B+tI)(B-tI)=0$ 可知，每一行乘以 $B-tI$ 都得到零。若两行都为零，则 $A=a_0I$，任意非零行向量都是左本征矢。

**双正交归一化。** 两个本征值不同时，左右本征矢满足 $(\lambda_i-\lambda_j)\langle L_i|R_j\rangle=0$，因为可以从左、右两边分别计算 $\langle L_i|A|R_j\rangle$。给定右本征矢 $|R_j\rangle$ 后，同一支的配对 $\langle\widetilde L_j|R_j\rangle$ 非零。只需缩放左本征矢，就能使同支的配对为 $1$。

$$
\boxed{
\langle L_j|
=\frac{\langle\widetilde L_j|}
       {\langle\widetilde L_j|R_j\rangle},
\qquad
\langle L_i|R_j\rangle=\delta_{ij}.
}
$$

第 3.2 节的例子中，$b=1$、$c=1/4$、$a_z=0$，而 $t=\pm1/2$。用第二条候选公式，得到 $\langle\widetilde L_\pm|=(1/4,\ \pm1/2)$。取右本征矢 $|R_\pm\rangle=(2,\ \pm1)^{\mathsf T}$，同一支的配对恰好等于 $1$，所以这两条行矢量正是第 3.2 节中 $S^{-1}$ 的两行。

在第 3.1 节的二阶 Jordan 情形，右本征矢可写成 $|R\rangle=B|w\rangle$，而左本征矢满足 $\langle L|B=0$，因此 $\langle L|R\rangle=0$。此时需要广义本征矢来补足基底。

## 3. 构造换基矩阵并判断能否对角化

### 3.1 本征值重合时，检查本征空间

把两个本征矢 $v_+,v_-$ 作为 $S$ 的两列，本征方程就可以合写成 $AS=S\operatorname{diag}(\lambda_+,\lambda_-)$。只要 $S$ 可逆，左乘 $S^{-1}$ 就完成了对角化。按第 2.1 节的 $D$ 分三种情形。

- $D\ne0$ 时有两个不同本征值。两个本征矢线性独立，因此一定能对角化。
- $D=0$ 且 $A=a_0I$ 时，本征空间是二维的。
- $D=0$ 且 $A\ne a_0I$ 时，$B$ 是非零奇异矩阵，秩为 $1$，因此只有一维本征空间。在适当基底下，$A$ 化为 Jordan 块 $\begin{pmatrix}a_0&1\\0&a_0\end{pmatrix}$。

前面平方相消的例子 $\sigma_x+i\sigma_y=\begin{pmatrix}0&2\\0&0\end{pmatrix}$ 就属于最后一种情形。特征多项式是 $\lambda^2$，本征矢全都沿着 $|0\rangle$ 方向。

还可以直接构造 Jordan 基底。因为 $B\ne0$，选一个满足 $Bw\ne0$ 的向量 $w$，记 $v=Bw$。由 $B^2=0$ 得 $Bv=0$，而 $Bw=v$。这两个关系保证 $(v,w)$ 线性独立，并且 $Av=a_0v$、$Aw=v+a_0w$。所以换到基底 $(v,w)$ 后，矩阵的右上角就是 $1$。

### 3.2 一般复矩阵的对角化算例

取矩阵

$$
A=\begin{pmatrix}0&1\\1/4&0\end{pmatrix}.
$$

它的泡利系数是

$$
a_0=a_z=0,\qquad a_x=\frac58,\qquad a_y=\frac{3i}{8}.
$$

于是 $D=(5/8)^2+(3i/8)^2=1/4$，本征值为 $\lambda_\pm=\pm1/2$。用第 2.2 节的第二个候选向量，再把两列分别乘以 $2$，得到 $v_\pm=(2,\pm1)^{\mathsf T}$。构造换基矩阵后直接验证

$$
S=\begin{pmatrix}2&2\\1&-1\end{pmatrix},
\quad
S^{-1}=\frac14\begin{pmatrix}1&2\\1&-2\end{pmatrix},
\quad
S^{-1}AS=\begin{pmatrix}1/2&0\\0&-1/2\end{pmatrix}.
$$

归一化后的两列内积为 $3/5$。相似对角化只要求两列线性独立，因此这里可以使用这组非正交本征矢。

### 3.3 酉对角化与厄米情形

若把 $S$ 的两列取成标准正交本征矢，$S$ 就是酉矩阵，此时 $S^{-1}=S^\dagger$。由正规矩阵的谱定理，$A$ 能酉对角化当且仅当 $AA^\dagger=A^\dagger A$。厄米矩阵满足这个条件。

对厄米矩阵，令 $R=|\mathbf a|$。本征值为 $a_0\pm R$。当 $R>0$ 且 $R+a_z>0$ 时，可以直接从泡利系数构造一组正交归一的本征矢。

$$
v_+=\frac{(R+a_z,\,a_x+i a_y)^{\mathsf T}}{\sqrt{2R(R+a_z)}},
\qquad
v_-=\frac{(-a_x+i a_y,\,R+a_z)^{\mathsf T}}{\sqrt{2R(R+a_z)}}.
$$

在 $a_z=-R<0$ 时，$v_+=|1\rangle$，$v_-=|0\rangle$。在 $R=0$ 时，两个本征值相同，任意标准正交基都可用来对角化。

## 4. 布洛赫球上的本征方向

### 4.1 同一纯态可以用多个向量表示

给定非零向量 $u=(u_0,u_1)^{\mathsf T}$，先用通常的复数范数归一化。

$$
\|u\|=\sqrt{|u_0|^2+|u_1|^2},
\qquad
|\psi\rangle=\frac{u}{\|u\|}
=\begin{pmatrix}\alpha\\ \beta\end{pmatrix}
=\alpha|0\rangle+\beta|1\rangle,
\qquad
|\alpha|^2+|\beta|^2=1.
$$

$|\psi\rangle$ 和 $e^{i\chi}|\psi\rangle$ 表示同一个纯态。这里 $e^{i\chi}$ 同时乘在两个分量上，称为**整体相位**。对未归一化向量而言，$u$ 和 $cu$（$c\in\mathbb C$ 且 $c\ne0$）也表示同一个纯态。比如 $(1,0)^{\mathsf T}$、$(2,0)^{\mathsf T}$ 和 $(i,0)^{\mathsf T}$ 都表示 $|0\rangle$。

因此，与球面点一一对应的是**一维复子空间**，也叫复射线。在 $\alpha\ne0$ 时，复数比值 $w=\beta/\alpha$ 就确定了这条射线。$\alpha=0$ 时可记作 $w=\infty$，它对应 $|1\rangle$。零向量无法归一化。

### 4.2 角度记录的是概率和相对相位

两个复分量原本有四个实参数。归一化去掉一个，整体相位再去掉一个，剩下两个参数，可以用球坐标表示。

$$
|\psi(\theta,\phi)\rangle
=\cos\frac{\theta}{2}|0\rangle
+e^{i\phi}\sin\frac{\theta}{2}|1\rangle,
\qquad
0\le\theta\le\pi,\quad 0\le\phi<2\pi .
$$

$\theta$ 是从北极量起的角度。在计算基底下测量，得到 $0$ 和 $1$ 的概率分别是 $\cos^2(\theta/2)$ 和 $\sin^2(\theta/2)$。$\phi$ 是 $\beta$ 相对于 $\alpha$ 的**相对相位**。固定 $\theta$ 改变 $\phi$，这两个概率相同，其他测量的结果概率可以改变。在南、北极只有一个分量非零，$\phi$ 不影响该点表示的态。

相对相位的作用可以用 $|+\rangle=(|0\rangle+|1\rangle)/\sqrt2$ 和 $|-\rangle=(|0\rangle-|1\rangle)/\sqrt2$ 来看。两者在计算基底中都给出各 $1/2$ 的概率，但它们互相正交。在 $\{|+\rangle,|-\rangle\}$ 基底中做测量，便能区分这两个态。

### 4.3 在复分量、复数比值和球坐标之间换算

纯态对应的布洛赫向量为

$$
\boxed{
\mathbf r
=\bigl(2\operatorname{Re}(\alpha^*\beta),\
         2\operatorname{Im}(\alpha^*\beta),\
         |\alpha|^2-|\beta|^2\bigr)
=\bigl(\sin\theta\cos\phi,\ \sin\theta\sin\phi,\ \cos\theta\bigr).
}
$$

它始终在单位球面上，因为

$$
|\mathbf r|^2
=4|\alpha|^2|\beta|^2+(|\alpha|^2-|\beta|^2)^2
=(|\alpha|^2+|\beta|^2)^2=1.
$$

给定有限的 $w=\beta/\alpha$，可以直接取 $|\psi\rangle=(1,w)^{\mathsf T}/\sqrt{1+|w|^2}$。对应的双向换算是

$$
\mathbf r=\frac{(2\operatorname{Re}w,\ 2\operatorname{Im}w,\ 1-|w|^2)}
                  {1+|w|^2},
\qquad
w=\frac{r_x+i r_y}{1+r_z}\quad (r_z\ne-1).
$$

因此 $w=0$ 在北极，$|w|=1$ 在赤道，$w=\infty$ 在南极。比值的辐角决定方位角，$\theta=2\arctan|w|$ 给出极角。

| 布洛赫球方向 | 对应纯态 |
| --- | --- |
| $+z,\ -z$ | $\lvert0\rangle,\ \lvert1\rangle$ |
| $+x,\ -x$ | $(\lvert0\rangle+\lvert1\rangle)/\sqrt2,\ (\lvert0\rangle-\lvert1\rangle)/\sqrt2$ |
| $+y,\ -y$ | $(\lvert0\rangle+i\lvert1\rangle)/\sqrt2,\ (\lvert0\rangle-i\lvert1\rangle)/\sqrt2$ |

### 4.4 从泡利系数读出本征方向

当 $A$ 厄米且 $R=|\mathbf a|>0$ 时，写

$$
\frac{\mathbf a}{R}
=(\sin\theta\cos\phi,\sin\theta\sin\phi,\cos\theta).
$$

一组标准正交本征矢是

$$
v_+=\begin{pmatrix}\cos(\theta/2)\\ e^{i\phi}\sin(\theta/2)\end{pmatrix},
\qquad
v_-=\begin{pmatrix}-e^{-i\phi}\sin(\theta/2)\\ \cos(\theta/2)\end{pmatrix},
\qquad
\lambda_\pm=a_0\pm R.
$$

它们在布洛赫球上是 $\pm\mathbf a/R$ 两个对径点。

一般复矩阵的泡利系数 $\mathbf a$ 可以取复数。求球面坐标时，先把每个右本征矢按通常的复数范数归一化，再代入第 4.3 节的坐标公式。第 3.2 节中的两个本征矢对应

$$
\frac1{\sqrt5}\begin{pmatrix}2\\\pm1\end{pmatrix}
\quad\longmapsto\quad
\mathbf r_\pm=(\pm4/5,\,0,\,3/5).
$$

两点都在北半球，图上的非对径位置对应本征矢的非正交性。

## 5. 非厄米矩阵的一般结论

取 $\hbar=1$，用 $i\partial_t|\psi\rangle=H|\psi\rangle$ 描述有效演化。若某个本征值写成 $\lambda=\omega-i\gamma$，该模态就带有因子 $e^{-i\omega t}e^{-\gamma t}$。实部给出振荡频率，$\gamma>0$ 表示振幅衰减，$\gamma<0$ 表示振幅增长。光学中的增益与损耗、开放量子系统向环境泄漏，都可以在有效矩阵中用这种方式描述。

1. **Jordan 标准形**。任意有限维复方阵都相似于若干 Jordan 块的直和，每个块写成 $J=\lambda I+N$，其中 $N$ 幂零。对于二阶块，$e^{-itJ}=e^{-it\lambda}(I-itN)$。因此在同一个复频率的指数因子之外，还会出现随时间线性变化的项。它来自广义本征矢沿 Jordan 链向本征矢的耦合。

2. **奇异值分解与极分解**。任意复方阵都可以写成 $A=U\Sigma V^\dagger$，其中 $U,V$ 酉，$\Sigma$ 的对角元是非负的奇异值。也可以写成 $A=QP$，其中 $Q$ 可取为酉矩阵，$P=\sqrt{A^\dagger A}$。几何上，矩阵先沿 $P$ 的正交主轴伸缩，再做酉变换。若 $A=e^{-itH}$ 是传播矩阵，其最大奇异值给出固定演化时长 $t$ 时，在所有单位初态中可达到的最大末态范数。

3. **谱位移界**。若 $A=S\Lambda S^{-1}$ 可对角化，那么 $A+E$ 的任意本征值到 $A$ 的谱的距离至多是 $\|S\|_2\|S^{-1}\|_2\|E\|_2$。当归一化后的右本征矢接近同一方向时，$S$ 的条件数会变大。此时很小的矩阵扰动也可能引起较大的频率或衰减率变化。

4. **左右本征矢与双正交分解**。可对角化时，取 $S$ 的列为右本征矢 $|R_j\rangle$，$S^{-1}$ 的各行是对应的左本征矢 $\langle L_j|$，则 $\langle L_i|R_j\rangle=\delta_{ij}$，且 $A=\sum_j\lambda_j|R_j\rangle\langle L_j|$。物理上，右本征矢给出模态的空间形状，左本征矢作用在初态上，给出该模态被激发的复振幅 $\langle L_j|\psi(0)\rangle$。

5. **赝厄米性与实谱条件**。对可对角化的矩阵，存在可逆的厄米矩阵 $\eta$ 满足 $A^\dagger\eta=\eta A$，当且仅当其谱在复共轭下保持不变，按重数计入每个本征值。如果 $\eta$ 可选为正定，$A$ 就相似于厄米矩阵，谱全实。反过来，有限维可对角化的实谱矩阵也存在这样的正定 $\eta$。对于由该矩阵生成的时间演化，守恒的是相应的加权范数 $\langle\psi|\eta|\psi\rangle$。

6. **二阶例外点**。当参数调到二阶 EP 时，两个本征值重合，两个右本征方向也合并，形成一个二阶 Jordan 块。用第 2 章的泡利系数表示，此时 $D=0$ 且 $\mathbf a\ne0$。在使 $D$ 出现非零一阶变化的扰动方向上，本征值分裂与扰动的平方根成正比。对应到第 4 章的布洛赫球，原来代表两个本征模的点合成一个点。

## 6. 密度矩阵（补充）

密度矩阵 $\rho$ 描述量子态，满足厄米、半正定、迹为 $1$。对单量子比特，$\rho=(I+\mathbf r\cdot\boldsymbol\sigma)/2$ 且 $|\mathbf r|\le1$。r的取值构成另外一个Bloch球, 球面表示纯态，球内表示混合态，球心是完全混合态 $I/2$。统计混合对应球面纯态点的概率加权平均。**给定任意允许的测量 $\{E_a\}$，结果概率由 $p(a|\rho)=\operatorname{Tr}(\rho E_a)$ 确定。同一个 $\rho$ 的不同制备方式给出相同的结果统计，无需额外知道它由哪些纯态混合而来。**
