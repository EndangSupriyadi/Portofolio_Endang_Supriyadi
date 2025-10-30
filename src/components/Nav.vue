<template>
    <nav class="fixed top-0 left-0 right-0 z-50">
      <div class="navbar bg-base-100">
        <div class="navbar-start">
          <div class="dropdown">
            <div tabindex="0" role="button" class="btn btn-ghost lg:hidden text-slate-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul
              tabindex="0"
              class="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt- w-52 p-2 shadow text-slate-700">
                <li class="text-slate-700"><RouterLink to="/">Home</RouterLink></li>
                <li class="text-slate-700"><RouterLink to="/about">About</RouterLink></li>
                <li class="text-slate-700"><RouterLink to="/skill">Skill</RouterLink></li>
                <li class="text-slate-700"><RouterLink to="/experience">Experience</RouterLink></li>
                <li class="text-slate-700"><RouterLink to="/portofolio">Portofolio</RouterLink></li>
            </ul>
          </div>
          <p class="btn btn-ghost text-xl" style="color: #617d8b;"><RouterLink to="/portofolio">Portofolio</RouterLink></p>
        </div>
        <div class="navbar-end hidden lg:flex text-slate-700">
          <ul class="menu menu-horizontal px-1 text-slate-700">
                <li><RouterLink to="/">Home</RouterLink></li>
                <li><RouterLink to="/about">About</RouterLink></li>
                <li><RouterLink to="/skill">Skill</RouterLink></li>
                <li><RouterLink to="/experience">Experience</RouterLink></li>
                <li><RouterLink to="/portofolio">Portofolio</RouterLink></li>
          </ul>
        </div>
      </div>
    </nav>
</template>