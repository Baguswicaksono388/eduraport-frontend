<template>
  <div class="h-screen w-full bg-slate-950 text-white flex flex-col font-sans overflow-hidden select-none">
    <!-- Header Toolbar -->
    <header class="p-3 sm:p-4 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 flex flex-col sm:flex-row sm:justify-between sm:items-center shadow-lg z-20 gap-3">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center shadow-md shadow-sm font-black text-white text-lg">
            ⚡
          </div>
          <div>
            <h1 class="text-base sm:text-lg font-black tracking-tight flex items-center gap-2">
              EduScanner <span class="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-blue-600/15 text-blue-300 border border-blue-500/30">Gerbang Hybrid</span>
            </h1>
            <p class="text-[11px] text-slate-400 font-medium">
              {{ moodMode === 'gate' ? 'Presensi Real-time & Mood Siswa · QR & RFID' : 'Presensi Real-time · QR & RFID' }}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2 sm:hidden">
          <span class="text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1.5 border"
                :class="isOnline ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border-rose-500/30'">
            <span class="w-1.5 h-1.5 rounded-full" :class="isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'"></span>
            {{ isOnline ? 'Online' : 'Offline' }}
          </span>
          <button @click="router.push('/')" class="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors border border-slate-700">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
      
      <div class="flex flex-wrap sm:flex-nowrap justify-between sm:justify-end items-center gap-2.5">
        <!-- School Selector -->
        <select v-if="!isSchoolLocked" v-model="currentSchoolId" class="bg-slate-800 text-slate-200 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-900/20">
          <option v-for="school in schools" :key="school.id" :value="school.id">
            {{ school.name }}
          </option>
        </select>

        <!-- UF-2: Button Cari Nama Siswa (Kartu Tertinggal) -->
        <button 
          @click="openManualSearchModal" 
          class="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
          title="Presensi manual jika siswa lupa membawa kartu QR"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span>Cari Nama (Kartu Tertinggal)</span>
        </button>

        <!-- Live Feed Drawer Toggle Button -->
        <button 
          @click="showFeedDrawer = !showFeedDrawer" 
          class="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold transition-colors"
        >
          <span>📋 Riwayat ({{ todaySummary.total_present }})</span>
        </button>

        <!-- Status Badge Desktop -->
        <div class="hidden sm:flex items-center gap-2">
          <span class="text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1.5 border"
                :class="isOnline ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border-rose-500/30'">
            <span class="w-1.5 h-1.5 rounded-full" :class="isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'"></span>
            {{ isOnline ? 'Online' : 'Offline' }}
          </span>
          <button @click="router.push('/')" class="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors border border-slate-700" title="Keluar">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- Top Navigation Bar -->
    <nav class="bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 py-2">
      <div class="flex items-center gap-2">
        <span class="px-3 py-1 font-bold text-xs sm:text-sm text-blue-300 border-b-2 border-blue-400 bg-blue-600/10 flex items-center gap-2">
          <span>📷 Kamera QR</span>
          <span class="text-slate-600">/</span>
          <span class="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px] sm:text-xs">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            🏷️ Tap Kartu RFID Siap
          </span>
        </span>
      </div>
      <NuxtLink 
        to="/attendance-analytics?tab=mood"
        target="_blank"
        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-all shadow-sm active:scale-95"
        title="Buka Dasbor Analitik Mood & Care Alert di Portal"
      >
        <span>📊 Analitik Mood di Portal</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </NuxtLink>
    </nav>

    <!-- Kiosk Multi-Activity Selector Bar (Sekolah / Shalat / Ekstra + Arah Masuk/Pulang) -->
    <div class="bg-slate-900/95 border-b border-slate-800 px-4 py-2 flex flex-wrap items-center justify-between gap-2 z-20">
      <div class="flex items-center gap-1.5">
        <button
          type="button"
          data-testid="kiosk-mode-school"
          @click="activityMode = 'school'"
          class="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border"
          :class="kioskModeBtnClass('school')"
        >
          🏫 Sekolah
        </button>
        <button
          type="button"
          data-testid="kiosk-mode-shalat"
          @click="activityMode = 'shalat'"
          class="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border"
          :class="kioskModeBtnClass('shalat')"
        >
          🕌 Shalat
        </button>
        <button
          type="button"
          data-testid="kiosk-mode-ekstra"
          @click="activityMode = 'extracurricular'"
          class="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border"
          :class="kioskModeBtnClass('extracurricular')"
        >
          ⚽ Ekstra
        </button>
      </div>

      <!-- Sub-options for Active Mode -->
      <div class="flex flex-wrap items-center gap-2">
        <!-- Shalat Selector -->
        <template v-if="activityMode === 'shalat'">
          <select
            v-model="selectedShalatItemId"
            data-testid="kiosk-shalat-select"
            class="bg-slate-800 text-emerald-200 border border-emerald-500/40 rounded-xl px-3 py-1.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="" disabled>-- Pilih Waktu Shalat --</option>
            <option v-for="item in shalatItems" :key="item.id" :value="item.id">
              🕌 {{ item.name }}
            </option>
          </select>
          <span v-if="shalatItems.length === 0" class="text-[11px] text-amber-400 font-semibold">
            Belum ada amalan shalat aktif di Pesantren
          </span>
        </template>

        <!-- Extracurricular Selector -->
        <template v-else-if="activityMode === 'extracurricular'">
          <select
            v-model="selectedExtracurricularId"
            data-testid="kiosk-ekstra-select"
            class="bg-slate-800 text-sky-200 border border-sky-500/40 rounded-xl px-3 py-1.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="" disabled>-- Pilih Ekstrakurikuler --</option>
            <option v-for="ex in extracurriculars" :key="ex.id" :value="ex.id">
              ⚽ {{ ex.name }}
            </option>
          </select>
          <span v-if="extracurriculars.length === 0" class="text-[11px] text-amber-400 font-semibold">
            Belum ada ekstrakurikuler aktif
          </span>
        </template>

        <!-- Direction Toggle (Sekolah & Ekstra) -->
        <div v-if="activityMode !== 'shalat'" class="flex items-center bg-slate-800 border border-slate-700 rounded-lg p-0.5 text-xs font-bold">
          <button
            type="button"
            data-testid="kiosk-dir-in"
            @click="scanDirection = 'in'"
            class="px-2.5 py-1 rounded-md transition-colors"
            :class="kioskDirBtnClass('in')"
          >
            {{ activityMode === 'school' ? '☀️ Berangkat' : '➡️ Berangkat Ekstra' }}
          </button>
          <button
            type="button"
            data-testid="kiosk-dir-out"
            @click="scanDirection = 'out'"
            class="px-2.5 py-1 rounded-md transition-colors"
            :class="kioskDirBtnClass('out')"
          >
            {{ activityMode === 'school' ? '🏠 Pulang' : '⬅️ Pulang Ekstra' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Main Content Area -->
    <main class="flex-1 relative bg-black flex flex-col overflow-hidden">
      
      <!-- SCANNER TAB -->
      <div v-if="currentTab === 'scan'" class="absolute inset-0 flex items-center justify-center">
        <!-- Live QR Camera Stream -->
        <qrcode-stream
          :constraints="cameraConstraints"
          :paused="scanning || !!pendingMoodScan"
          :track="paintBoundingBox"
          @detect="onDetect"
          @error="onError"
          class="w-full h-full object-cover absolute inset-0"
        >
          <!-- Viewfinder Target Reticle -->
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div class="w-64 h-64 sm:w-80 sm:h-80 border-2 border-dashed border-blue-400/60 rounded-3xl relative flex items-center justify-center">
              <div class="absolute -top-3 px-3 py-1 bg-slate-900/90 text-[10px] font-bold text-blue-300 rounded-full border border-blue-500/30 uppercase tracking-widest flex items-center gap-1.5 shadow-md">
                <span>📷 Scan QR / 🏷️ Tap RFID</span>
              </div>
              <div class="w-12 h-1 bg-blue-500/80 absolute top-0 left-0 rounded-tl-3xl"></div>
              <div class="w-1 h-12 bg-blue-500/80 absolute top-0 left-0 rounded-tl-3xl"></div>
              <div class="w-12 h-1 bg-blue-500/80 absolute top-0 right-0 rounded-tr-3xl"></div>
              <div class="w-1 h-12 bg-blue-500/80 absolute top-0 right-0 rounded-tr-3xl"></div>
              <div class="w-12 h-1 bg-blue-500/80 absolute bottom-0 left-0 rounded-bl-3xl"></div>
              <div class="w-1 h-12 bg-blue-500/80 absolute bottom-0 left-0 rounded-bl-3xl"></div>
              <div class="w-12 h-1 bg-blue-500/80 absolute bottom-0 right-0 rounded-br-3xl"></div>
              <div class="w-1 h-12 bg-blue-500/80 absolute bottom-0 right-0 rounded-br-3xl"></div>
            </div>
          </div>
        </qrcode-stream>

        <!-- Processing Indicator Overlay -->
        <div v-if="scanning && !pendingMoodScan" class="absolute inset-0 bg-slate-950/70 backdrop-blur-sm flex flex-col items-center justify-center z-20">
          <div class="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p class="text-sm font-bold text-slate-200 tracking-wide">Membaca Kartu Siswa...</p>
        </div>

        <!-- UF-1: Rich Arrival Feedback Card (Green / Yellow / Blue) -->
        <transition name="slide-down">
          <div 
            v-if="arrivalFeedback" 
            class="absolute top-4 inset-x-4 max-w-lg mx-auto z-40 p-4 rounded-2xl shadow-2xl backdrop-blur-xl border flex items-center justify-between gap-4 animate-in fade-in zoom-in-95 duration-200"
            :class="getFeedbackCardClass(arrivalFeedback.check_in_status)"
          >
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-inner"
                   :class="getFeedbackIconBg(arrivalFeedback.check_in_status)">
                {{ arrivalFeedback.check_in_status === 'terlambat' ? '⏰' : '✅' }}
              </div>
              <div>
                <h3 class="font-black text-base text-white tracking-tight leading-snug">
                  {{ arrivalFeedback.student_name }}
                </h3>
                <p class="text-xs text-white/80 font-medium">
                  {{ arrivalFeedback.class_name || 'Siswa' }} <span v-if="arrivalFeedback.nis">· NIS: {{ arrivalFeedback.nis }}</span>
                </p>
                <div class="flex flex-wrap items-center gap-2 mt-1.5">
                  <span v-if="arrivalFeedback.activity_label" class="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-white/15 text-white border border-white/25">
                    {{ arrivalFeedback.activity_label }}
                  </span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm border"
                        :class="getFeedbackPillClass(arrivalFeedback.check_in_status)">
                    {{ getFeedbackStatusLabel(arrivalFeedback.check_in_status, arrivalFeedback.late_minutes, arrivalFeedback.activity_type, arrivalFeedback.direction) }}
                  </span>
                  <span v-if="arrivalFeedback.method === 'rfid'" class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-600/15 text-blue-300 border border-blue-500/30">
                    🏷️ RFID Tap
                  </span>
                  <span v-else-if="arrivalFeedback.method === 'qr'" class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    📷 QR Scan
                  </span>
                  <span v-else-if="arrivalFeedback.method === 'manual_search'" class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    📝 Manual
                  </span>
                  <span class="text-[11px] text-white/70 font-semibold">
                    {{ arrivalFeedback.time_str }}
                  </span>
                </div>
              </div>
            </div>

            <button @click="arrivalFeedback = null" class="text-white/60 hover:text-white p-1">
              ✕
            </button>
          </div>
        </transition>

        <!-- General Alert Toast -->
        <transition name="fade">
          <div v-if="lastResult" 
               class="absolute inset-x-0 bottom-24 mx-4 max-w-md mx-auto p-3.5 rounded-2xl shadow-2xl backdrop-blur-md border transform transition-all z-30 flex items-center gap-3"
               :class="lastResult.success ? 'bg-emerald-900/90 border-emerald-500/40 text-emerald-100' : 'bg-rose-900/90 border-rose-500/40 text-rose-100'">
            <div class="p-1.5 rounded-xl" :class="lastResult.success ? 'bg-emerald-500/20' : 'bg-rose-500/20'">
              <span class="text-lg">{{ lastResult.success ? '✓' : '✕' }}</span>
            </div>
            <div class="flex-1 text-xs font-semibold leading-relaxed">
              {{ lastResult.message }}
            </div>
          </div>
        </transition>

        <!-- UF-1: Mood Selection Dialog (With Prominent Skip Button & 5s Auto-Dismiss) -->
        <transition name="fade">
          <div v-if="pendingMoodScan" class="absolute inset-0 bg-slate-950/90 backdrop-blur-xl flex flex-col items-center justify-center z-50 p-6 animate-in fade-in duration-200">
            <div class="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col items-center text-center">
              
              <!-- Student Header in Dialog -->
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center text-2xl font-black text-white shadow-lg mb-3">
                {{ pendingMoodScan.student_name ? pendingMoodScan.student_name[0] : '🎒' }}
              </div>
              <h2 class="text-lg sm:text-xl font-black text-white tracking-tight">
                {{ pendingMoodScan.student_name || 'Selamat Datang!' }}
              </h2>
              <p class="text-xs text-slate-400 mt-0.5">
                {{ pendingMoodScan.class_name ? 'Kelas ' + pendingMoodScan.class_name : 'Presensi Gerbang' }}
              </p>

              <div class="my-6 w-full">
                <p class="text-sm font-bold text-slate-300 mb-4">Bagaimana perasaanmu pagi ini?</p>
                <div class="grid grid-cols-5 gap-2 sm:gap-3 w-full">
                  <button 
                    v-for="m in moodOptions" 
                    :key="m.value" 
                    @click="submitMood(m.value)" 
                    class="flex flex-col items-center p-2.5 sm:p-3 rounded-2xl border transition-all transform active:scale-90 hover:-translate-y-1"
                    :class="m.class"
                  >
                    <span class="text-3xl sm:text-4xl mb-1.5">{{ m.emoji }}</span>
                    <span class="text-[11px] font-black">{{ m.label }}</span>
                  </button>
                </div>
              </div>

              <!-- Fast-Path Skip Button (UF-1: Prevent Queue Bottleneck) -->
              <div class="w-full flex flex-col items-center gap-3">
                <button 
                  @click="skipMood" 
                  class="w-full py-3 px-4 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-300 font-bold text-xs rounded-xl border border-slate-700 transition-all flex items-center justify-center gap-2"
                >
                  <span>⏩ Lewati (Lanjut Antrean)</span>
                </button>

                <!-- 5s Auto-Dismiss Countdown -->
                <p class="text-[11px] text-slate-400 font-medium">
                  Otomatis ditutup dalam <span class="text-blue-400 font-black">{{ moodCountdown }}</span> detik...
                </p>
              </div>

            </div>
          </div>
        </transition>

        <!-- Live Daily Counters Bar Bottom -->
        <div class="absolute bottom-4 inset-x-4 max-w-xl mx-auto z-20 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-3 shadow-xl flex items-center justify-between text-xs">
          <div class="flex items-center gap-3">
            <div class="flex flex-col">
              <span class="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Hadir Hari Ini</span>
              <span class="text-base font-black text-white">{{ todaySummary.total_present }} <span class="text-xs text-slate-400 font-normal">/ {{ todaySummary.total_students }}</span></span>
            </div>
            <div class="h-7 w-px bg-slate-800"></div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold text-[10px]">
                Tepat: {{ todaySummary.on_time }}
              </span>
              <span class="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold text-[10px]">
                Telat: {{ todaySummary.late }}
              </span>
              <span v-if="todaySummary.manual_search > 0" class="px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold text-[10px]" title="Input manual">
                Manual: {{ todaySummary.manual_search }}
              </span>
            </div>
          </div>

          <div class="flex items-center gap-1.5">
            <span class="text-[10px] text-slate-400 uppercase font-bold">Antrean:</span>
            <span class="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded-lg text-xs font-black" :class="pendingCount > 0 ? 'text-amber-400 animate-pulse' : 'text-slate-300'">
              {{ pendingCount }}
            </span>
          </div>
        </div>

      </div>

      <!-- UF-2: Manual Search Modal (Kartu Tertinggal) -->
      <div v-if="showManualSearch" class="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
        <div class="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 flex flex-col max-h-[85vh]">
          
          <div class="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h3 class="text-base font-black text-white flex items-center gap-2">
                🔍 Presensi Manual (Kartu Tertinggal)
              </h3>
              <p class="text-xs text-slate-400 mt-0.5">Pilih nama siswa yang tidak membawa kartu QR</p>
            </div>
            <button @click="showManualSearch = false" class="p-1.5 text-slate-400 hover:text-white rounded-lg">
              ✕
            </button>
          </div>

          <!-- Search Input -->
          <div class="mt-4 relative">
            <input 
              v-model="manualSearchKeyword"
              type="text" 
              placeholder="Ketik nama atau NIS siswa..." 
              class="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
              autofocus
            />
            <span v-if="manualSearchKeyword" @click="manualSearchKeyword = ''" class="absolute right-3 top-2.5 text-slate-400 hover:text-white cursor-pointer text-xs">
              ✕
            </span>
          </div>

          <!-- Filtered Student List -->
          <div class="mt-4 flex-1 overflow-y-auto divide-y divide-slate-800 pr-1">
            <div 
              v-for="s in filteredCachedStudents" 
              :key="s.student_id" 
              @click="selectManualStudent(s)"
              class="py-3 px-3 rounded-xl hover:bg-slate-800/60 cursor-pointer transition-colors flex items-center justify-between group"
            >
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-blue-600/20 text-blue-300 border border-blue-500/30 flex items-center justify-center font-bold text-sm">
                  {{ s.student_name[0] }}
                </div>
                <div>
                  <p class="text-xs sm:text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                    {{ s.student_name }}
                  </p>
                  <p class="text-[11px] text-slate-400">
                    {{ s.class_name || 'Tanpa Kelas' }} <span v-if="s.nis">· NIS: {{ s.nis }}</span>
                  </p>
                </div>
              </div>

              <span class="text-xs px-2.5 py-1 bg-blue-600/15 text-blue-300 border border-blue-500/30 rounded-lg font-bold group-hover:bg-blue-900 group-hover:text-white transition-all">
                Pilih Siswa →
              </span>
            </div>

            <div v-if="filteredCachedStudents.length === 0" class="py-12 text-center text-xs text-slate-400">
              Tidak ada siswa yang cocok dengan pencarian "{{ manualSearchKeyword }}".
            </div>
          </div>

          <div class="pt-4 border-t border-slate-800 mt-2 flex justify-between items-center text-[11px] text-slate-400">
            <span>Tercatat {{ cachedStudents.length }} siswa dalam memori offline.</span>
            <button @click="showManualSearch = false" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-bold">
              Tutup
            </button>
          </div>

        </div>
      </div>

      <!-- Live Recent Scans Drawer -->
      <div v-if="showFeedDrawer" class="fixed inset-y-0 right-0 w-full sm:w-96 bg-slate-900/95 backdrop-blur-xl border-l border-slate-800 z-50 p-5 flex flex-col shadow-2xl animate-in slide-in-from-right duration-200">
        <div class="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h3 class="text-sm font-black text-white flex items-center gap-2">
              📋 30 Scan Terakhir Hari Ini
            </h3>
            <p class="text-[11px] text-slate-400 mt-0.5">Live feed presensi gerbang</p>
          </div>
          <button @click="showFeedDrawer = false" class="p-1.5 text-slate-400 hover:text-white rounded-lg">
            ✕
          </button>
        </div>

        <div class="flex-1 overflow-y-auto divide-y divide-slate-800/80 my-4 pr-1">
          <div v-for="scan in recentScans" :key="scan.student_id" class="py-2.5 flex items-center justify-between text-xs">
            <div class="flex items-center gap-2.5">
              <span class="text-xl">{{ MOOD_EMOJIS[scan.mood] || (activityMode === 'shalat' ? '🕌' : activityMode === 'extracurricular' ? '⚽' : '🎒') }}</span>
              <div>
                <p class="font-bold text-white text-xs truncate max-w-[150px]">{{ scan.student_name }}</p>
                <p class="text-[10px] text-slate-400">
                  {{ scan.class_name || '-' }}
                  <span v-if="scan.check_in_time"> · Masuk {{ formatTimeShort(scan.check_in_time) }}</span>
                  <span v-if="scan.check_out_time" class="text-amber-300"> · Pulang {{ formatTimeShort(scan.check_out_time) }}</span>
                </p>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold border"
                  :class="getFeedbackPillClass(scan.check_in_status || 'tepat')">
              {{ scan.check_out_time ? 'Pulang' : (scan.check_in_status || 'Hadir') }}
            </span>
          </div>

          <div v-if="recentScans.length === 0" class="py-16 text-center text-xs text-slate-400">
            Belum ada scan masuk hari ini.
          </div>
        </div>

        <button @click="fetchTodaySummary" class="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold border border-slate-700">
          🔄 Muat Ulang Live Feed
        </button>
      </div>

    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { QrcodeStream } from 'vue-qrcode-reader'
import { useNetwork } from '@vueuse/core'
import { db } from '~/utils/db'
import { useApi } from '~/composables/useApi'
import { useSchoolContext } from '~/composables/useSchoolContext'

definePageMeta({
  layout: false
})

const router = useRouter()
const { isOnline } = useNetwork()
const { fetcher } = useApi()
const { selectedSchoolId: currentSchoolId, initContext, isSchoolLocked, schools } = useSchoolContext()

// Scanner State
const scanning = ref(false)
const currentTab = ref('scan')
const kioskModeBtnClass = (mode) => {
  if (activityMode.value === mode) {
    if (mode === 'shalat') return 'bg-emerald-700 text-white border-emerald-500'
    if (mode === 'extracurricular') return 'bg-sky-700 text-white border-sky-500'
    return 'bg-[#1D4ED8] text-white border-blue-400'
  }
  return 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
}
const kioskDirBtnClass = (dir) => {
  if (scanDirection.value === dir) {
    return dir === 'in' ? 'bg-emerald-700 text-white' : 'bg-amber-700 text-white'
  }
  return 'text-slate-300 hover:text-white'
}
const cameraConstraints = ref({ facingMode: 'environment' })
const cameraError = ref(null)
const lastResult = ref(null)
const pendingCount = ref(0)
const arrivalFeedback = ref(null)
const pendingMoodScan = ref(null)
const moodCountdown = ref(5)
let countdownTimer = null
let resultTimeout = null
let syncInterval = null
let feedInterval = null

// Manual Search State (UF-2)
const showManualSearch = ref(false)
const manualSearchKeyword = ref('')
const cachedStudents = ref([])

// Live Today Summary & Recent Scans
const showFeedDrawer = ref(false)
const todaySummary = ref({
  total_students: 0,
  total_present: 0,
  checked_out: 0,
  on_time: 0,
  late: 0,
  early: 0,
  manual_search: 0
})
const recentScans = ref([])

// Time Rules & Multi-Activity Kiosk Context
const timeRules = ref([])
const moodMode = ref('gate') // 'gate' | 'classroom' | 'off' from DB attendance_settings
const activityMode = ref('school') // 'school' | 'shalat' | 'extracurricular'
const scanDirection = ref('in') // 'in' | 'out'
const shalatItems = ref([])
const selectedShalatItemId = ref('')
const extracurriculars = ref([])
const selectedExtracurricularId = ref('')

const MOOD_EMOJIS = {
  senang: '😄',
  biasa: '😐',
  sedih: '😢',
  lelah: '😴',
  kesal: '😠'
}

const moodOptions = [
  { value: 'senang', label: 'Senang', emoji: '😄', class: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20' },
  { value: 'biasa', label: 'Biasa', emoji: '😐', class: 'bg-slate-500/10 border-slate-500/30 text-slate-300 hover:bg-slate-500/20' },
  { value: 'sedih', label: 'Sedih', emoji: '😢', class: 'bg-blue-500/10 border-blue-500/30 text-blue-300 hover:bg-blue-500/20' },
  { value: 'lelah', label: 'Lelah', emoji: '😴', class: 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20' },
  { value: 'kesal', label: 'Kesal', emoji: '😠', class: 'bg-rose-500/10 border-rose-500/30 text-rose-300 hover:bg-rose-500/20' }
]

// Web Audio API Sound Synthesizer (Zero asset dependency)
const playAudioFeedback = (type) => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    if (type === 'success') {
      // Pleasant high-pitched "bip"
      osc.type = 'sine'
      osc.frequency.setValueAtTime(880, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.08)
      gain.gain.setValueAtTime(0.3, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12)
      osc.start()
      osc.stop(ctx.currentTime + 0.12)
    } else if (type === 'warning') {
      // Duplicate warning tone
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(520, ctx.currentTime)
      osc.frequency.setValueAtTime(440, ctx.currentTime + 0.08)
      gain.gain.setValueAtTime(0.25, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.16)
      osc.start()
      osc.stop(ctx.currentTime + 0.16)
    } else {
      // Rejection / Error tone
      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(320, ctx.currentTime)
      gain.gain.setValueAtTime(0.2, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.18)
      osc.start()
      osc.stop(ctx.currentTime + 0.18)
    }
  } catch (e) {
    console.warn('Audio feedback failed or not permitted by browser autoplay policy', e)
  }
}

// Generate UUID v4
const generateScanId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

// Lifecycle Hooks
onMounted(async () => {
  await initContext()
  await updatePendingCount()
  await loadBootstrapData()
  await fetchTodaySummary()

  // Periodic background tasks
  syncInterval = setInterval(syncQueue, 5000)
  feedInterval = setInterval(fetchTodaySummary, 15000)

  // USB RFID Reader Keyboard Wedge listener
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyDown)
  }
})

onUnmounted(() => {
  clearTimeout(resultTimeout)
  clearInterval(syncInterval)
  clearInterval(feedInterval)
  clearInterval(countdownTimer)
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeyDown)
  }
})

watch(currentSchoolId, async (newVal) => {
  if (newVal) {
    await loadBootstrapData()
    await fetchTodaySummary()
  }
})

watch([activityMode, selectedShalatItemId, selectedExtracurricularId], async () => {
  await fetchTodaySummary()
})

// Bootstrap Offline Student Cache, Activities & Settings
const loadBootstrapData = async () => {
  if (!currentSchoolId.value) return
  try {
    const res = await fetcher(`/school/${currentSchoolId.value}/attendance/scanner/bootstrap`)
    if (res && res.data) {
      timeRules.value = res.data.time_rules || []
      const serverMoodMode = ['gate', 'classroom', 'off'].includes(res.data.settings?.mood_mode)
        ? res.data.settings.mood_mode
        : 'gate'
      moodMode.value = serverMoodMode
      await db.settingsCache.put({ school_id: currentSchoolId.value, mood_mode: serverMoodMode })

      const students = res.data.students || []
      const ekstraList = res.data.extracurriculars || []
      const shalatList = res.data.shalat_items || []

      extracurriculars.value = ekstraList
      shalatItems.value = shalatList

      if (ekstraList.length > 0 && !selectedExtracurricularId.value) {
        selectedExtracurricularId.value = ekstraList[0].id
      }
      if (shalatList.length > 0 && !selectedShalatItemId.value) {
        selectedShalatItemId.value = shalatList[0].id
      }

      // Auto-suggest check-out direction if past check_out_from when check_out_enabled is active
      const schoolRule = timeRules.value.find((r) => r.scope_type === 'school')
      if (schoolRule?.check_out_enabled && schoolRule?.check_out_from) {
        const now = new Date()
        const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
        if (hhmm >= schoolRule.check_out_from) {
          scanDirection.value = 'out'
        }
      }

      // Cache into Dexie for offline kiosk operation
      if (students.length > 0) {
        await db.studentsCache.clear()
        await db.studentsCache.bulkPut(students)
      }
      if (ekstraList.length > 0) {
        await db.extracurricularsCache.clear()
        await db.extracurricularsCache.bulkPut(
          ekstraList.map((e) => ({
            id: e.id,
            name: e.name,
            meta: e.schedule,
            member_student_ids: Array.isArray(e.member_student_ids) ? e.member_student_ids : []
          }))
        )
      }
      if (shalatList.length > 0) {
        await db.shalatItemsCache.clear()
        await db.shalatItemsCache.bulkPut(shalatList.map((s) => ({ id: s.id, name: s.name, meta: s.category })))
      }
      cachedStudents.value = students
    }
  } catch (err) {
    console.warn('Failed to load online bootstrap data, loading from local Dexie cache...', err)
    const cachedSetting = currentSchoolId.value ? await db.settingsCache.get(currentSchoolId.value) : null
    if (cachedSetting?.mood_mode) {
      moodMode.value = cachedSetting.mood_mode
    }
    cachedStudents.value = await db.studentsCache.toArray()
    if (extracurriculars.value.length === 0) {
      extracurriculars.value = await db.extracurricularsCache.toArray()
      if (extracurriculars.value.length > 0 && !selectedExtracurricularId.value) {
        selectedExtracurricularId.value = extracurriculars.value[0].id
      }
    }
    if (shalatItems.value.length === 0) {
      shalatItems.value = await db.shalatItemsCache.toArray()
      if (shalatItems.value.length > 0 && !selectedShalatItemId.value) {
        selectedShalatItemId.value = shalatItems.value[0].id
      }
    }
  }
}

// Today Live Summary & Recent Feed
const fetchTodaySummary = async () => {
  if (!currentSchoolId.value || !isOnline.value) return
  try {
    const params = new URLSearchParams()
    params.set('activity_type', activityMode.value)
    if (activityMode.value === 'shalat' && selectedShalatItemId.value) {
      params.set('reference_id', selectedShalatItemId.value)
    } else if (activityMode.value === 'extracurricular' && selectedExtracurricularId.value) {
      params.set('reference_id', selectedExtracurricularId.value)
    }
    const res = await fetcher(`/school/${currentSchoolId.value}/attendance/scanner/today?${params.toString()}`)
    if (res && res.data) {
      todaySummary.value = res.data.summary || todaySummary.value
      recentScans.value = res.data.recent_scans || []
    }
  } catch (err) {
    console.warn('Failed to load today scanner summary:', err)
  }
}

const updatePendingCount = async () => {
  pendingCount.value = await db.scanQueue.where('status').equals('pending').count()
}

const showResult = (success, message) => {
  lastResult.value = { success, message }
  clearTimeout(resultTimeout)
  resultTimeout = setTimeout(() => {
    lastResult.value = null
  }, 3500)
}

// Calculate status on client for instantaneous visual feedback
const evaluateScanStatus = (scanDate) => {
  let appliedRule = timeRules.value.find((r) => r.scope_type === 'school')
  let checkInStatus = 'tepat'
  let lateMinutes = 0

  if (appliedRule && appliedRule.on_time_until) {
    const scanH = scanDate.getHours()
    const scanM = scanDate.getMinutes()
    const [onH, onM] = appliedRule.on_time_until.split(':').map(Number)
    const tolerance = appliedRule.late_tolerance_min || 0
    const diffMin = (scanH * 60 + scanM) - (onH * 60 + onM)

    if (appliedRule.check_in_start) {
      const [startH, startM] = appliedRule.check_in_start.split(':').map(Number)
      if ((scanH * 60 + scanM) < (startH * 60 + startM)) {
        checkInStatus = 'awal'
      } else if (diffMin > tolerance) {
        checkInStatus = 'terlambat'
        lateMinutes = diffMin
      }
    } else if (diffMin > tolerance) {
      checkInStatus = 'terlambat'
      lateMinutes = diffMin
    }
  }

  return { checkInStatus, lateMinutes }
}

// Unified Multi-Activity Dispatcher for QR, RFID & Manual Search
const getActiveScanContext = () => {
  const mode = activityMode.value
  if (mode === 'shalat') {
    if (!selectedShalatItemId.value) {
      return { valid: false, error: 'Pilih waktu shalat terlebih dahulu.' }
    }
    const item = shalatItems.value.find((i) => i.id === selectedShalatItemId.value)
    return {
      valid: true,
      activity_type: 'shalat',
      direction: 'in',
      reference_id: selectedShalatItemId.value,
      activity_label: `🕌 ${item?.name || 'Shalat'}`
    }
  }
  if (mode === 'extracurricular') {
    if (!selectedExtracurricularId.value) {
      return { valid: false, error: 'Pilih ekstrakurikuler terlebih dahulu.' }
    }
    const ex = extracurriculars.value.find((e) => e.id === selectedExtracurricularId.value)
    const dirLabel = scanDirection.value === 'out' ? 'Pulang Ekstra' : 'Berangkat Ekstra'
    return {
      valid: true,
      activity_type: 'extracurricular',
      direction: scanDirection.value,
      reference_id: selectedExtracurricularId.value,
      activity_label: `⚽ ${dirLabel}: ${ex?.name || 'Ekskul'}`
    }
  }
  const dirLabel = scanDirection.value === 'out' ? 'Pulang Sekolah' : 'Berangkat Sekolah'
  return {
    valid: true,
    activity_type: 'school',
    direction: scanDirection.value,
    reference_id: null,
    activity_label: scanDirection.value === 'out' ? `🏠 ${dirLabel}` : `🏫 ${dirLabel}`
  }
}

const triggerStudentScan = async (student, method, payload) => {
  const ctx = getActiveScanContext()
  if (!ctx.valid) {
    playAudioFeedback('error')
    showResult(false, ctx.error)
    scanning.value = false
    return
  }

  if (ctx.activity_type === 'extracurricular') {
    const ex = extracurriculars.value.find((e) => e.id === ctx.reference_id)
    if (Array.isArray(ex?.member_student_ids) && !ex.member_student_ids.includes(student.student_id)) {
      playAudioFeedback('error')
      showResult(false, `${student.student_name} bukan anggota ekskul ${ex.name} pada tahun ajaran aktif.`)
      scanning.value = false
      return
    }
  }

  const now = new Date()
  const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  const isSchoolCheckIn = ctx.activity_type === 'school' && ctx.direction === 'in'
  const { checkInStatus, lateMinutes } = isSchoolCheckIn
    ? evaluateScanStatus(now)
    : { checkInStatus: 'tepat', lateMinutes: 0 }

  playAudioFeedback('success')

  arrivalFeedback.value = {
    student_name: student ? student.student_name : 'Siswa Terdaftar',
    class_name: student ? student.class_name : '',
    nis: student ? student.nis : '',
    check_in_status: checkInStatus,
    late_minutes: lateMinutes,
    time_str: timeStr,
    method,
    activity_type: ctx.activity_type,
    direction: ctx.direction,
    activity_label: ctx.activity_label
  }

  const scanDraft = {
    client_scan_id: generateScanId(),
    payload: payload || undefined,
    student_id: student?.student_id,
    student_name: student?.student_name,
    class_name: student?.class_name,
    method,
    activity_type: ctx.activity_type,
    direction: ctx.direction,
    reference_id: ctx.reference_id,
    timestamp: now.getTime()
  }

  // Ask for Gate SEL Mood ONLY during Morning School Check-in when DB setting mood_mode === 'gate'
  if (isSchoolCheckIn && moodMode.value === 'gate') {
    pendingMoodScan.value = scanDraft
    startMoodCountdown()
  } else {
    await enqueueScanRecord(scanDraft, null)
  }
}

// UF-1: Handle QR Detection
const onDetect = async (detectedCodes) => {
  if (!detectedCodes) return
  const codes = Array.isArray(detectedCodes) ? detectedCodes : [detectedCodes]
  if (codes.length === 0) return

  if (scanning.value || pendingMoodScan.value) {
    return
  }

  const code = codes[0]
  const payload = code.rawValue || code.content
  if (!payload) return

  scanning.value = true

  try {
    if (!payload.startsWith('ERQR1:')) {
      playAudioFeedback('error')
      showResult(false, 'Format QR tidak valid.')
      scanning.value = false
      return
    }

    const rawToken = payload.substring(6)
    let student = await db.studentsCache.where('token').equals(rawToken).first()
    if (!student) {
      student = await db.studentsCache.where('token').equals(payload).first()
    }
    if (!student && cachedStudents.value.length > 0) {
      student = cachedStudents.value.find((s) => s.token === rawToken || s.token === payload)
    }

    if (!student) {
      playAudioFeedback('error')
      showResult(false, 'Kartu tidak berlaku atau belum terdaftar.')
      scanning.value = false
      return
    }

    await triggerStudentScan(student, 'qr', payload)
  } catch (err) {
    console.error('[Scanner] Error processing scan:', err)
    playAudioFeedback('error')
    showResult(false, 'Terjadi kesalahan pemrosesan scan.')
    scanning.value = false
  }
}

// --- Model Hybrid: USB RFID Keyboard Wedge Listener ---
let rfidBuffer = ''
let lastKeypressTime = 0

const handleKeyDown = (event) => {
  // Ignore if user is currently typing in an input/textarea element (e.g. manual search input)
  const target = event.target
  const isInputFocused = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
  if (isInputFocused) {
    return
  }

  // Prevent handling during another active scan/mood processing
  if (scanning.value || !!pendingMoodScan.value) {
    rfidBuffer = ''
    return
  }

  const now = Date.now()
  const timeDiff = now - lastKeypressTime
  lastKeypressTime = now

  if (event.key === 'Enter') {
    const candidateCode = rfidBuffer.trim()
    rfidBuffer = ''
    if (candidateCode.length >= 3) {
      event.preventDefault()
      processRfidScan(candidateCode)
    }
    return
  }

  // If gap between keystrokes > 500ms, consider it user typing slowly, reset buffer
  if (timeDiff > 500) {
    rfidBuffer = ''
  }

  // Accumulate single printable characters
  if (event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey) {
    rfidBuffer += event.key
  }
}

// Process Scanned RFID Code (Model Hybrid)
const processRfidScan = async (scannedCode) => {
  if (scanning.value || pendingMoodScan.value) return
  if (!scannedCode) return

  scanning.value = true

  try {
    const cleanCode = scannedCode.trim()
    const cleanNoZeros = cleanCode.replace(/^0+/, '')

    // 1. Search in Dexie local cache by rfid_uid, nis, or token
    let student = await db.studentsCache.where('rfid_uid').equals(cleanCode).first()
    if (!student && cleanNoZeros) {
      student = await db.studentsCache.where('rfid_uid').equals(cleanNoZeros).first()
    }
    if (!student) {
      student = await db.studentsCache.where('nis').equals(cleanCode).first()
    }
    if (!student && cleanNoZeros) {
      student = await db.studentsCache.where('nis').equals(cleanNoZeros).first()
    }
    if (!student) {
      student = await db.studentsCache.where('token').equals(cleanCode).first()
    }
    if (!student && cleanCode.startsWith('ERQR1:')) {
      student = await db.studentsCache.where('token').equals(cleanCode.substring(6)).first()
    }

    // 2. In-memory fallback if Dexie index missed
    if (!student && cachedStudents.value.length > 0) {
      student = cachedStudents.value.find((s) => 
        (s.rfid_uid && (s.rfid_uid.toLowerCase() === cleanCode.toLowerCase() || (cleanNoZeros && s.rfid_uid.toLowerCase() === cleanNoZeros.toLowerCase()))) ||
        (s.nis && (s.nis === cleanCode || (cleanNoZeros && s.nis === cleanNoZeros))) ||
        (s.token && (s.token === cleanCode || s.token === `ERQR1:${cleanCode}`))
      )
    }

    // UF-6 & AC-1: Unregistered or invalid RFID must be rejected immediately
    if (!student) {
      playAudioFeedback('error')
      showResult(false, `Kartu RFID [${cleanCode}] belum terdaftar.`)
      scanning.value = false
      return
    }

    await triggerStudentScan(student, 'rfid', `ERRFID1:${cleanCode}`)
  } catch (err) {
    console.error('[RFID] Gagal memproses tap kartu:', err)
    playAudioFeedback('error')
    showResult(false, 'Terjadi kesalahan saat membaca kartu RFID.')
    scanning.value = false
  }
}

// UF-2: Manual Search (Kartu Tertinggal)
const openManualSearchModal = () => {
  manualSearchKeyword.value = ''
  showManualSearch.value = true
}

const filteredCachedStudents = computed(() => {
  if (!manualSearchKeyword.value.trim()) return cachedStudents.value.slice(0, 20)
  const q = manualSearchKeyword.value.toLowerCase()
  return cachedStudents.value
    .filter((s) => s.student_name.toLowerCase().includes(q) || (s.nis && s.nis.includes(q)))
    .slice(0, 25)
})

const selectManualStudent = async (student) => {
  showManualSearch.value = false
  await triggerStudentScan(student, 'manual_search')
}

// Mood Dialog Countdown & Actions
const startMoodCountdown = () => {
  moodCountdown.value = 5
  clearInterval(countdownTimer)
  countdownTimer = setInterval(() => {
    moodCountdown.value--
    if (moodCountdown.value <= 0) {
      clearInterval(countdownTimer)
      skipMood()
    }
  }, 1000)
}

const submitMood = async (mood) => {
  clearInterval(countdownTimer)
  await persistScan(mood)
}

const skipMood = async () => {
  clearInterval(countdownTimer)
  await persistScan(null)
}

const enqueueScanRecord = async (draft, mood) => {
  const scanData = {
    client_scan_id: draft.client_scan_id,
    payload: draft.payload || undefined,
    student_id: draft.student_id || undefined,
    student_name: draft.student_name || undefined,
    class_name: draft.class_name || undefined,
    method: draft.method,
    activity_type: draft.activity_type || 'school',
    direction: draft.direction || 'in',
    reference_id: draft.reference_id || null,
    mood: mood || null,
    timestamp: draft.timestamp,
    status: 'pending'
  }

  try {
    await db.scanQueue.add(scanData)
    await updatePendingCount()
    todaySummary.value.total_present++

    if (isOnline.value) {
      await syncQueue()
    }
  } catch (err) {
    console.error('[Scanner] Failed to save scan to Dexie:', err)
    showResult(false, 'Gagal menyimpan scan ke memori lokal.')
  } finally {
    setTimeout(() => {
      scanning.value = false
    }, 600)
  }
}

const persistScan = async (mood) => {
  if (!pendingMoodScan.value) return
  const draft = pendingMoodScan.value
  pendingMoodScan.value = null
  await enqueueScanRecord(draft, mood)
}

// Offline Queue Synchronization (UF-4)
const syncQueue = async () => {
  if (!isOnline.value) return
  if (!currentSchoolId.value) return

  const pendingItems = await db.scanQueue.where('status').equals('pending').toArray()
  if (pendingItems.length === 0) return

  try {
    const payloadItems = pendingItems.map((item) => ({
      id: item.client_scan_id,
      client_scan_id: item.client_scan_id,
      payload: item.payload,
      student_id: item.student_id,
      method: item.method,
      activity_type: item.activity_type || 'school',
      direction: item.direction || 'in',
      reference_id: item.reference_id || null,
      mood: item.mood,
      timestamp: item.timestamp
    }))

    const response = await fetcher(`/school/${currentSchoolId.value}/attendance/scans/bulk`, {
      method: 'POST',
      body: payloadItems
    })

    if (response) {
      const resultItems = Array.isArray(response?.data?.items) ? response.data.items : []
      const rejectedNonMember = resultItems.find(
        (r) => r.status === 'rejected' && r.reject_reason === 'not_extracurricular_member'
      )
      const rejectedInactive = resultItems.find(
        (r) => r.status === 'rejected' && r.reject_reason === 'student_inactive'
      )
      if (rejectedNonMember) {
        playAudioFeedback('error')
        showResult(
          false,
          `${rejectedNonMember.student_name || 'Siswa'} bukan anggota ekskul ${rejectedNonMember.activity_name || ''}.`
        )
      } else if (rejectedInactive) {
        playAudioFeedback('error')
        showResult(false, `${rejectedInactive.student_name || 'Siswa'} berstatus tidak aktif.`)
      }

      const idsToDelete = pendingItems.map((item) => item.id).filter(Boolean)
      await db.scanQueue.bulkDelete(idsToDelete)
      await updatePendingCount()
      await fetchTodaySummary()
    }
  } catch (error) {
    console.error('Failed to sync scans:', error)
  }
}

const onError = (err) => {
  console.error('[QR Error]', err)

  // Fallback: If rear camera ('environment') not found, fallback to front camera / default webcam ('user')
  if ((err.name === 'NotFoundError' || err.name === 'OverconstrainedError') && cameraConstraints.value?.facingMode === 'environment') {
    console.warn('[QR Scanner] Kamera belakang tidak ditemukan. Beralih ke webcam/kamera depan...')
    cameraConstraints.value = { facingMode: 'user' }
    return
  }

  playAudioFeedback('error')
  cameraError.value = err.name

  if (err.name === 'NotAllowedError') {
    showResult(false, 'Izin kamera ditolak oleh browser. Pastikan izin kamera aktif.')
  } else if (err.name === 'NotFoundError' || err.name === 'OverconstrainedError') {
    showResult(false, 'Tidak ada kamera/webcam terdeteksi pada perangkat ini. Silakan gunakan tombol "Cari Nama (Manual)".')
  } else {
    showResult(false, 'Kamera tidak dapat diakses (sedang digunakan aplikasi lain atau non-HTTPS).')
  }
}

const paintBoundingBox = (detectedCodes, ctx) => {
  for (const detectedCode of detectedCodes) {
    const { boundingBox: { x, y, width, height } } = detectedCode
    ctx.lineWidth = 4
    ctx.strokeStyle = '#2563EB'
    ctx.strokeRect(x, y, width, height)
  }
}

// Visual Helpers
const getFeedbackCardClass = (status) => {
  switch (status) {
    case 'terlambat':
      return 'bg-amber-950/90 border-amber-500/50 text-amber-50 shadow-amber-950/50'
    case 'awal':
      return 'bg-sky-950/90 border-sky-500/50 text-sky-50 shadow-sky-950/50'
    case 'tepat':
    default:
      return 'bg-emerald-950/90 border-emerald-500/50 text-emerald-50 shadow-emerald-950/50'
  }
}

const getFeedbackIconBg = (status) => {
  switch (status) {
    case 'terlambat': return 'bg-amber-500/20 text-amber-300'
    case 'awal': return 'bg-sky-500/20 text-sky-300'
    case 'tepat':
    default: return 'bg-emerald-500/20 text-emerald-300'
  }
}

const getFeedbackPillClass = (status) => {
  switch (status) {
    case 'terlambat': return 'bg-amber-500/20 text-amber-300 border-amber-500/40'
    case 'awal': return 'bg-sky-500/20 text-sky-300 border-sky-500/40'
    case 'tepat':
    default: return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  }
}

const getFeedbackStatusLabel = (status, lateMinutes, activityType = 'school', direction = 'in') => {
  if (activityType === 'shalat') return 'Tercatat Ibadah'
  if (activityType === 'extracurricular') {
    return direction === 'out' ? 'Pulang Ekstra' : 'Hadir Ekstra'
  }
  if (direction === 'out') return 'Pulang Sekolah'
  if (status === 'terlambat') {
    return lateMinutes > 0 ? `Terlambat ${lateMinutes} Menit` : 'Terlambat'
  }
  if (status === 'awal') return 'Lebih Awal'
  return 'Tepat Waktu'
}

const formatTimeShort = (dStr) => {
  if (!dStr) return ''
  const d = new Date(dStr)
  return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(12px);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.96);
}
</style>
